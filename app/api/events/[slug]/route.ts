import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logServerError } from "@/lib/logger";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: Params) {
  try {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();

    const event = await prisma.event.findUnique({
      where: { slug: decodedSlug },
    });

    if (!event) {
      return NextResponse.json({ message: "Evento não encontrado." }, { status: 404 });
    }

    return NextResponse.json({ event });
  } catch (error) {
    logServerError("events-slug", error);
    return NextResponse.json({ message: "Erro ao carregar evento." }, { status: 500 });
  }
}
