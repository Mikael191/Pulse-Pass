import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { checkoutSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { paymentGateway } from "@/lib/payments";
import { createOrderFromCheckout } from "@/lib/checkout";
import { logServerError } from "@/lib/logger";
import { buildEventTicketTiers } from "@/lib/marketplace";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `checkout:${ip}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { message: "Muitas tentativas de checkout. Aguarde um instante e tente novamente." },
      { status: 429 },
    );
  }

  try {
    const user = await getUserFromRequest(request);

    if (!user) {
      return NextResponse.json({ message: "Faça login para finalizar o pedido." }, { status: 401 });
    }

    const payload = await request.json();
    const parsed = checkoutSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Dados inválidos no checkout." },
        { status: 400 },
      );
    }

    const totalItems = parsed.data.items.reduce((acc, item) => acc + item.quantity, 0);
    if (totalItems > 20) {
      return NextResponse.json({ message: "Limite máximo de 20 ingressos por pedido." }, { status: 400 });
    }

    const uniqueEventIds = Array.from(new Set(parsed.data.items.map((item) => item.eventId)));
    const events = await prisma.event.findMany({
      where: {
        id: { in: uniqueEventIds },
      },
    });

    if (events.length !== uniqueEventIds.length) {
      return NextResponse.json(
        { message: "Um dos eventos selecionados não está mais disponível." },
        { status: 404 },
      );
    }

    const eventMap = new Map(events.map((event) => [event.id, event]));
    let subtotalEstimate = 0;

    for (const item of parsed.data.items) {
      const event = eventMap.get(item.eventId);
      if (!event) {
        return NextResponse.json(
          { message: "Um dos eventos selecionados não está mais disponível." },
          { status: 404 },
        );
      }

      const tier = buildEventTicketTiers(event).find((entry) => entry.id === item.tierId);
      if (!tier) {
        return NextResponse.json(
          { message: "Um dos tipos de ingresso não está mais disponível." },
          { status: 409 },
        );
      }

      if (item.quantity > tier.maxPerOrder || item.quantity > tier.available) {
        return NextResponse.json(
          { message: `Quantidade indisponível para ${tier.type} em ${event.title}.` },
          { status: 409 },
        );
      }

      subtotalEstimate += tier.priceCents * item.quantity;
    }

    const payment =
      subtotalEstimate === 0
        ? { success: true as const, provider: "free", reference: `free-${Date.now()}` }
        : await paymentGateway.charge({
            amountCents: subtotalEstimate,
            buyerEmail: parsed.data.buyerEmail,
            orderReference: `${user.id}-${Date.now()}`,
          });

    if (!payment.success) {
      return NextResponse.json(
        { message: payment.failureReason ?? "Pagamento recusado. Revise os dados e tente novamente." },
        { status: 402 },
      );
    }

    const orderResult = await createOrderFromCheckout(prisma, user.id, parsed.data, {
      provider: payment.provider,
      reference: payment.reference,
    });

    if (!orderResult.ok) {
      const statusByReason = {
        INVALID_ITEMS: 400,
        EVENT_NOT_FOUND: 404,
        EVENT_CLOSED: 409,
        NOT_ENOUGH_TICKETS: 409,
        INVALID_TIER: 409,
      } as const;

      return NextResponse.json(
        { message: orderResult.message },
        { status: statusByReason[orderResult.reason] },
      );
    }

    return NextResponse.json({ orderId: orderResult.orderId }, { status: 201 });
  } catch (error) {
    logServerError("checkout", error, { ip });
    return NextResponse.json(
      { message: "Não foi possível concluir o pedido no momento. Tente novamente." },
      { status: 500 },
    );
  }
}
