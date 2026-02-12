import type { PrismaClient } from "@prisma/client";
import { createTicketCode } from "@/lib/tickets";
import { buildEventTicketTiers } from "@/lib/marketplace";
import type { CheckoutInput } from "@/lib/validators";

type CheckoutResult =
  | {
      ok: true;
      orderId: string;
    }
  | {
      ok: false;
      reason:
        | "EVENT_NOT_FOUND"
        | "EVENT_CLOSED"
        | "NOT_ENOUGH_TICKETS"
        | "INVALID_ITEMS"
        | "INVALID_TIER";
      message: string;
    };

type NormalizedItem = {
  eventId: string;
  tierId: string;
  quantity: number;
};

function normalizeItems(items: CheckoutInput["items"]) {
  const grouped = new Map<string, NormalizedItem>();

  for (const item of items) {
    const key = `${item.eventId}:${item.tierId}`;
    const current = grouped.get(key);

    if (!current) {
      grouped.set(key, {
        eventId: item.eventId,
        tierId: item.tierId,
        quantity: item.quantity,
      });
      continue;
    }

    grouped.set(key, {
      ...current,
      quantity: current.quantity + item.quantity,
    });
  }

  return Array.from(grouped.values());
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
      const uniqueEventIds = Array.from(new Set(normalizedItems.map((item) => item.eventId)));
      const events = await tx.event.findMany({
        where: { id: { in: uniqueEventIds } },
      });

      if (events.length !== uniqueEventIds.length) {
        throw new Error("EVENT_NOT_FOUND");
      }

      const now = new Date();
      const eventMap = new Map(events.map((event) => [event.id, event]));
      const quantityByEvent = new Map<string, number>();

      for (const item of normalizedItems) {
        const event = eventMap.get(item.eventId);
        if (!event) {
          throw new Error("EVENT_NOT_FOUND");
        }

        if (event.eventDate <= now) {
          throw new Error("EVENT_CLOSED");
        }

        const tiers = buildEventTicketTiers(event);
        const tier = tiers.find((entry) => entry.id === item.tierId);

        if (!tier) {
          throw new Error("INVALID_TIER");
        }

        if (item.quantity > tier.maxPerOrder || item.quantity > tier.available) {
          throw new Error("NOT_ENOUGH_TICKETS");
        }

        const currentTotal = quantityByEvent.get(item.eventId) ?? 0;
        quantityByEvent.set(item.eventId, currentTotal + item.quantity);
      }

      for (const [eventId, quantity] of quantityByEvent.entries()) {
        const event = eventMap.get(eventId);

        if (!event) {
          throw new Error("EVENT_NOT_FOUND");
        }

        if (event.totalTickets - event.ticketsSold < quantity) {
          throw new Error("NOT_ENOUGH_TICKETS");
        }
      }

      for (const [eventId, quantity] of quantityByEvent.entries()) {
        const event = eventMap.get(eventId)!;
        const updated = await tx.event.updateMany({
          where: {
            id: eventId,
            ticketsSold: {
              lte: event.totalTickets - quantity,
            },
          },
          data: {
            ticketsSold: {
              increment: quantity,
            },
          },
        });

        if (updated.count === 0) {
          throw new Error("NOT_ENOUGH_TICKETS");
        }
      }

      const orderItemsData = normalizedItems.map((item) => {
        const event = eventMap.get(item.eventId)!;
        const tier = buildEventTicketTiers(event).find((entry) => entry.id === item.tierId)!;

        return {
          eventId: event.id,
          eventTitle: event.title,
          eventCity: event.city,
          eventVenue: event.venue,
          eventDate: event.eventDate,
          tierId: tier.id,
          tierType: tier.type,
          lotLabel: tier.lot,
          quantity: item.quantity,
          unitPriceCents: tier.priceCents,
          subtotalCents: tier.priceCents * item.quantity,
        };
      });

      const subtotalCents = orderItemsData.reduce((acc, item) => acc + item.subtotalCents, 0);
      const serviceFeeCents = subtotalCents > 0 ? Math.round(subtotalCents * 0.08) : 0;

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
                tierId: item.tierId,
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

      if (error.message === "INVALID_TIER") {
        return {
          ok: false,
          reason: "INVALID_TIER",
          message: "Um dos tipos de ingresso não está mais disponível.",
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
