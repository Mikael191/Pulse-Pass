import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { logServerError } from "@/lib/logger";

type Params = {
  params: Promise<{ id: string }>;
};

function toIcsDate(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/g, "");
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
    }

    const { id } = await params;
    const itemId = request.nextUrl.searchParams.get("itemId");

    const order = await prisma.order.findFirst({
      where: {
        id,
        userId: user.id,
      },
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json({ message: "Pedido não encontrado." }, { status: 404 });
    }

    const selectedItem = itemId ? order.items.find((item) => item.id === itemId) : order.items[0];

    if (!selectedItem) {
      return NextResponse.json({ message: "Evento não encontrado no pedido." }, { status: 404 });
    }

    const start = selectedItem.eventDate;
    const end = new Date(selectedItem.eventDate.getTime() + 3 * 60 * 60 * 1000);

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//PulsePass//Calendario//PT-BR",
      "BEGIN:VEVENT",
      `UID:${selectedItem.id}@pulsepass.com.br`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${selectedItem.eventTitle}`,
      `LOCATION:${selectedItem.eventVenue}, ${selectedItem.eventCity}`,
      `DESCRIPTION:Ingresso PulsePass - Pedido ${order.id} - ${selectedItem.tierType}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    const ics = lines.join("\r\n");

    return new NextResponse(ics, {
      status: 200,
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition": `attachment; filename="evento-${selectedItem.id}.ics"`,
      },
    });
  } catch (error) {
    logServerError("orders-calendar", error);
    return NextResponse.json({ message: "Erro ao gerar calendário." }, { status: 500 });
  }
}
