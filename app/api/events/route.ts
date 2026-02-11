import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { eventCreateSchema } from "@/lib/validators";
import { slugify } from "@/lib/slugify";

export async function GET(request: NextRequest) {
  const featuredOnly = request.nextUrl.searchParams.get("featured") === "1";

  const events = await prisma.event.findMany({
    where: {
      eventDate: { gte: new Date() },
      ...(featuredOnly ? { isFeatured: true } : {}),
    },
    orderBy: { eventDate: "asc" },
  });

  return NextResponse.json({ events });
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);

    if (!user) {
      return NextResponse.json({ message: "Nao autenticado." }, { status: 401 });
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json({ message: "Somente admins podem criar eventos." }, { status: 403 });
    }

    const json = await request.json();
    const parsed = eventCreateSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Dados invalidos." },
        { status: 400 },
      );
    }

    if (parsed.data.eventDate <= new Date()) {
      return NextResponse.json({ message: "A data do evento deve ser futura." }, { status: 400 });
    }

    const baseSlug = slugify(parsed.data.title) || `evento-${Date.now()}`;
    let slug = baseSlug;
    let count = 1;

    while (await prisma.event.findUnique({ where: { slug }, select: { id: true } })) {
      slug = `${baseSlug}-${count}`;
      count += 1;
    }

    const event = await prisma.event.create({
      data: {
        ...parsed.data,
        slug,
      },
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Erro interno ao criar evento." }, { status: 500 });
  }
}

