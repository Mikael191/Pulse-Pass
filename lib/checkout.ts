import type { PrismaClient } from "@prisma/client";
import { createTicketCode } from "@/lib/tickets";
import type { CheckoutInput } from "@/lib/validators";

type CheckoutResult =
  | {
      ok: true;
      orderId: string;
    }
  | {
      ok: false;
      reason: "EVENT_NOT_FOUND" | "EVENT_CLOSED" | "NOT_ENOUGH_TICKETS" | "INVALID_ITEMS";
      message: string;
    };

function normalizeItems(items: CheckoutInput["items"]) {
  const grouped = new Map<string, number>();

  for (const item of items) {
    const current = grouped.get(item.eventId) ?? 0;
    grouped.set(item.eventId, current + item.quantity);
  }

  return Array.from(grouped.entries()).map(([eventId, quantity]) => ({ eventId, quantity }));
}

export async function createOrderFromCheckout(
  prisma: PrismaClient,
  userId: string,
  input: CheckoutInput,
  payment: { provider: string; reference: string },
): Promise<CheckoutResult> {
  const normalizedItems = normalizeItems(input.items);

  if (!normalizedItems.length) {
    return {
      ok: false,
      reason: "INVALID_ITEMS",
      message: "Seu carrinho está vazio.",
    };
  }

  try {
    const order = await prisma.$transaction(async (tx) => {
      const events = await tx.event.findMany({
        where: { id: { in: normalizedItems.map((item) => item.eventId) } },
      });

      if (events.length !== normalizedItems.length) {
        throw new Error("EVENT_NOT_FOUND");
      }

      const now = new Date();
      const eventMap = new Map(events.map((event) => [event.id, event]));

      for (const item of normalizedItems) {
        const event = eventMap.get(item.eventId);

        if (!event) {
          throw new Error("EVENT_NOT_FOUND");
        }

        if (event.eventDate <= now) {
          throw new Error("EVENT_CLOSED");
        }

        if (event.totalTickets - event.ticketsSold < item.quantity) {
          throw new Error("NOT_ENOUGH_TICKETS");
        }
      }

      for (const item of normalizedItems) {
        const event = eventMap.get(item.eventId)!;
        const updated = await tx.event.updateMany({
          where: {
            id: event.id,
            ticketsSold: {
              lte: event.totalTickets - item.quantity,
            },
          },
          data: {
            ticketsSold: {
              increment: item.quantity,
            },
          },
        });

        if (updated.count === 0) {
          throw new Error("NOT_ENOUGH_TICKETS");
        }
      }

      const orderItemsData = normalizedItems.map((item) => {
        const event = eventMap.get(item.eventId)!;
        return {
          eventId: event.id,
          eventTitle: event.title,
          eventCity: event.city,
          eventVenue: event.venue,
          eventDate: event.eventDate,
          quantity: item.quantity,
          unitPriceCents: event.priceCents,
          subtotalCents: event.priceCents * item.quantity,
        };
      });

      const subtotalCents = orderItemsData.reduce((acc, item) => acc + item.subtotalCents, 0);
      const serviceFeeCents = Math.round(subtotalCents * 0.08);

      const createdOrder = await tx.order.create({
        data: {
          userId,
          buyerName: input.buyerName,
          buyerEmail: input.buyerEmail,
          status: "CONFIRMED",
          paymentStatus: "PAID",
          paymentProvider: payment.provider,
          paymentReference: payment.reference,
          subtotalCents,
          serviceFeeCents,
          totalCents: subtotalCents + serviceFeeCents,
          confirmedAt: new Date(),
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: true,
        },
      });

      for (const item of createdOrder.items) {
        const event = eventMap.get(item.eventId)!;

        for (let index = 0; index < item.quantity; index += 1) {
          const code = createTicketCode(event.slug);

          await tx.ticket.create({
            data: {
              orderId: createdOrder.id,
              orderItemId: item.id,
              eventId: event.id,
              code,
              qrPayload: JSON.stringify({
                ticketCode: code,
                orderId: createdOrder.id,
                eventId: event.id,
              }),
            },
          });
        }
      }

      return createdOrder;
    });

    return {
      ok: true,
      orderId: order.id,
    };
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "EVENT_NOT_FOUND") {
        return {
          ok: false,
          reason: "EVENT_NOT_FOUND",
          message: "Um dos eventos do carrinho não foi encontrado.",
        };
      }

      if (error.message === "EVENT_CLOSED") {
        return {
          ok: false,
          reason: "EVENT_CLOSED",
          message: "Um dos eventos já encerrou as vendas.",
        };
      }

      if (error.message === "NOT_ENOUGH_TICKETS") {
        return {
          ok: false,
          reason: "NOT_ENOUGH_TICKETS",
          message: "Não há ingressos suficientes para concluir o pedido.",
        };
      }
    }

    throw error;
  }
}
