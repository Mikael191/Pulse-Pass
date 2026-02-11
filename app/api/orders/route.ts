import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { orderSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);

    if (!user) {
      return NextResponse.json({ message: "Nao autenticado." }, { status: 401 });
    }

    const json = await request.json();
    const parsed = orderSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Dados invalidos." },
        { status: 400 },
      );
    }

    const { eventId, quantity } = parsed.data;

    const order = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({
        where: { id: eventId },
        select: {
          id: true,
          title: true,
          eventDate: true,
          totalTickets: true,
          ticketsSold: true,
          priceCents: true,
        },
      });

      if (!event) {
        throw new Error("EVENT_NOT_FOUND");
      }

      if (event.eventDate <= new Date()) {
        throw new Error("EVENT_CLOSED");
      }

      const availableTickets = event.totalTickets - event.ticketsSold;

      if (availableTickets < quantity) {
        throw new Error("NOT_ENOUGH_TICKETS");
      }

      const updateResult = await tx.event.updateMany({
        where: {
          id: event.id,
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

      if (updateResult.count === 0) {
        throw new Error("SOLD_OUT_RACE");
      }

      const totalCents = event.priceCents * quantity;

      return tx.order.create({
        data: {
          userId: user.id,
          totalCents,
          items: {
            create: {
              eventId: event.id,
              quantity,
              unitPriceCents: event.priceCents,
              subtotalCents: totalCents,
            },
          },
        },
        include: {
          items: true,
        },
      });
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "EVENT_NOT_FOUND") {
        return NextResponse.json({ message: "Evento nao encontrado." }, { status: 404 });
      }

      if (error.message === "EVENT_CLOSED") {
        return NextResponse.json({ message: "Este evento nao aceita mais compras." }, { status: 400 });
      }

      if (error.message === "NOT_ENOUGH_TICKETS" || error.message === "SOLD_OUT_RACE") {
        return NextResponse.json({ message: "Ingressos insuficientes para essa compra." }, { status: 409 });
      }
    }

    return NextResponse.json({ message: "Erro interno ao finalizar pedido." }, { status: 500 });
  }
}

