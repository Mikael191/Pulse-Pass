import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { checkoutSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { paymentGateway } from "@/lib/payments";
import { createOrderFromCheckout } from "@/lib/checkout";
import { logServerError } from "@/lib/logger";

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
      return NextResponse.json(
        { message: "Limite máximo de 20 ingressos por pedido." },
        { status: 400 },
      );
    }

    const eventPrices = await prisma.event.findMany({
      where: {
        id: { in: parsed.data.items.map((item) => item.eventId) },
      },
      select: {
        id: true,
        priceCents: true,
      },
    });

    const uniqueEventIds = new Set(parsed.data.items.map((item) => item.eventId));

    if (eventPrices.length !== uniqueEventIds.size) {
      return NextResponse.json(
        { message: "Um dos eventos selecionados não está mais disponível." },
        { status: 404 },
      );
    }

    const priceMap = new Map(eventPrices.map((event) => [event.id, event.priceCents]));
    const subtotalEstimate = parsed.data.items.reduce((acc, item) => {
      const price = priceMap.get(item.eventId) ?? 0;
      return acc + price * item.quantity;
    }, 0);

    if (subtotalEstimate <= 0) {
      return NextResponse.json({ message: "Carrinho inválido para checkout." }, { status: 400 });
    }

    const payment = await paymentGateway.charge({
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
