import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getUserFromRequest } from "@/lib/request-auth";
import { eventCreateSchema, eventsFilterSchema } from "@/lib/validators";
import { slugify } from "@/lib/slugify";
import { logServerError } from "@/lib/logger";

export async function GET(request: NextRequest) {
  try {
    const query = eventsFilterSchema.safeParse({
      city: request.nextUrl.searchParams.get("city") || undefined,
      category: request.nextUrl.searchParams.get("category") || undefined,
      period: request.nextUrl.searchParams.get("period") || undefined,
      sort: request.nextUrl.searchParams.get("sort") || undefined,
    });

    const parsedQuery = query.success
      ? query.data
      : { city: undefined, category: "all", period: "all", sort: "date" };
    const now = new Date();

    const where: Prisma.EventWhereInput = {
      eventDate: { gte: now },
    };

    if (parsedQuery.city && parsedQuery.city !== "all") {
      where.city = parsedQuery.city;
    }

    if (parsedQuery.category === "SHOW" || parsedQuery.category === "FESTIVAL") {
      where.category = parsedQuery.category;
    }

    if (parsedQuery.period === "30") {
      where.eventDate = {
        gte: now,
        lte: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      };
    }

    if (parsedQuery.period === "90") {
      where.eventDate = {
        gte: now,
        lte: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
      };
    }

    const orderBy: Prisma.EventOrderByWithRelationInput =
      parsedQuery.sort === "price_asc"
        ? { priceCents: "asc" }
        : parsedQuery.sort === "price_desc"
          ? { priceCents: "desc" }
          : { eventDate: "asc" };

    const events = await prisma.event.findMany({
      where,
      orderBy,
    });

    return NextResponse.json({ events });
  } catch (error) {
    logServerError("events-get", error);
    return NextResponse.json({ message: "Não foi possível carregar os eventos." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);

    if (!user) {
      return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json({ message: "Somente admins podem criar eventos." }, { status: 403 });
    }

    const payload = await request.json();
    const parsed = eventCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Dados inválidos." },
        { status: 400 },
      );
    }

    if (parsed.data.eventDate <= new Date()) {
      return NextResponse.json({ message: "A data precisa ser futura." }, { status: 400 });
    }

    if (parsed.data.endDate && parsed.data.endDate <= parsed.data.eventDate) {
      return NextResponse.json(
        { message: "A data final precisa ser posterior ao início." },
        { status: 400 },
      );
    }

    if (parsed.data.ticketsSold > parsed.data.totalTickets) {
      return NextResponse.json(
        { message: "Ingressos vendidos não podem superar a capacidade." },
        { status: 400 },
      );
    }

    const baseSlug = slugify(parsed.data.title) || `evento-${Date.now()}`;
    let slug = baseSlug;
    let index = 1;

    while (await prisma.event.findUnique({ where: { slug }, select: { id: true } })) {
      slug = `${baseSlug}-${index}`;
      index += 1;
    }

    const event = await prisma.event.create({
      data: {
        ...parsed.data,
        slug,
      },
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    logServerError("events-post", error);
    return NextResponse.json({ message: "Erro ao criar evento." }, { status: 500 });
  }
}
