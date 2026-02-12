import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { formatDateTime, formatMoney } from "@/lib/formatters";
import { logServerError } from "@/lib/logger";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: Params) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
    }

    const { id } = await params;

    const order = await prisma.order.findFirst({
      where: {
        id,
        userId: user.id,
      },
      include: {
        items: {
          include: {
            tickets: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json({ message: "Pedido não encontrado." }, { status: 404 });
    }

    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

    let page = pdf.addPage([595.28, 841.89]);
    let y = 800;
    const left = 50;

    const write = (
      text: string,
      opts?: { size?: number; bold?: boolean; color?: [number, number, number] },
    ) => {
      if (y < 80) {
        page = pdf.addPage([595.28, 841.89]);
        y = 800;
      }

      const size = opts?.size ?? 11;
      const color = opts?.color ?? [0.15, 0.17, 0.22];

      page.drawText(text, {
        x: left,
        y,
        size,
        font: opts?.bold ? bold : font,
        color: rgb(color[0], color[1], color[2]),
      });

      y -= size + 6;
    };

    write("PulsePass - Comprovante de pedido", { size: 16, bold: true, color: [0.05, 0.11, 0.23] });
    write(`Pedido: ${order.id}`);
    write(`Comprador: ${order.buyerName} (${order.buyerEmail})`);
    write(`Data da confirmação: ${formatDateTime(order.confirmedAt ?? order.createdAt)}`);
    write(`Subtotal: ${formatMoney(order.subtotalCents)}`);
    write(`Taxa de serviço: ${formatMoney(order.serviceFeeCents)}`);
    write(`Total pago: ${formatMoney(order.totalCents)}`, { bold: true });
    y -= 8;

    write("Ingressos", { size: 14, bold: true, color: [0.05, 0.11, 0.23] });

    for (const item of order.items) {
      write(`${item.eventTitle} - ${item.eventCity}`, { bold: true });
      write(`Local: ${item.eventVenue}`);
      write(`Data: ${formatDateTime(item.eventDate)}`);
      write(`Tipo: ${item.tierType} (${item.lotLabel})`);
      write(`Quantidade: ${item.quantity}`);

      for (const ticket of item.tickets) {
        write(`• Código: ${ticket.code}`, { size: 10 });
      }

      y -= 6;
    }

    const bytes = await pdf.save();

    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="pedido-${order.id}.pdf"`,
      },
    });
  } catch (error) {
    logServerError("orders-pdf", error);
    return NextResponse.json({ message: "Erro ao gerar PDF do pedido." }, { status: 500 });
  }
}
