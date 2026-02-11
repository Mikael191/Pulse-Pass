import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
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
            event: true,
            tickets: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json({ message: "Pedido não encontrado." }, { status: 404 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    logServerError("orders-id-get", error);
    return NextResponse.json({ message: "Erro ao carregar pedido." }, { status: 500 });
  }
}
