import { Prisma } from "@prisma/client";
import { eventsFilterSchema, type EventFiltersInput } from "@/lib/validators";

type RawFilters = Record<string, string | string[] | undefined>;

export function parseEventFilters(params: RawFilters): EventFiltersInput {
  const parsed = eventsFilterSchema.safeParse({
    q: typeof params.q === "string" ? params.q : undefined,
    city: typeof params.city === "string" ? params.city : undefined,
    category: typeof params.category === "string" ? params.category : undefined,
    when: typeof params.when === "string" ? params.when : undefined,
    dateFrom: typeof params.dateFrom === "string" ? params.dateFrom : undefined,
    dateTo: typeof params.dateTo === "string" ? params.dateTo : undefined,
    price: typeof params.price === "string" ? params.price : undefined,
    sort: typeof params.sort === "string" ? params.sort : undefined,
    page: typeof params.page === "string" ? params.page : undefined,
  });

  return parsed.success
    ? parsed.data
    : {
        q: undefined,
        city: undefined,
        category: "all",
        when: "all",
        dateFrom: undefined,
        dateTo: undefined,
        price: "any",
        sort: "relevance",
        page: 1,
      };
}

export function buildEventWhere(filters: EventFiltersInput) {
  const now = new Date();
  const where: Prisma.EventWhereInput = {
    eventDate: { gte: now },
  };

  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q, mode: "insensitive" } },
      { summary: { contains: filters.q, mode: "insensitive" } },
      { venue: { contains: filters.q, mode: "insensitive" } },
      { city: { contains: filters.q, mode: "insensitive" } },
    ];
  }

  if (filters.city && filters.city !== "all") {
    where.city = filters.city;
  }

  if (filters.category !== "all") {
    where.category = filters.category;
  }

  if (filters.price === "free") {
    where.priceCents = 0;
  } else if (filters.price === "up-to-100") {
    where.priceCents = { lte: 10_000 };
  } else if (filters.price === "up-to-200") {
    where.priceCents = { lte: 20_000 };
  } else if (filters.price === "above-200") {
    where.priceCents = { gte: 20_001 };
  }

  if (filters.when === "today") {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    where.eventDate = { gte: start, lt: end };
  }

  if (filters.when === "weekend") {
    const day = now.getDay();
    const daysUntilSaturday = (6 - day + 7) % 7;
    const saturday = new Date(now);
    saturday.setDate(now.getDate() + daysUntilSaturday);
    saturday.setHours(0, 0, 0, 0);
    const monday = new Date(saturday);
    monday.setDate(saturday.getDate() + 2);
    where.eventDate = { gte: saturday, lt: monday };
  }

  if (filters.when === "30") {
    where.eventDate = {
      gte: now,
      lte: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
    };
  }

  if (filters.when === "90") {
    where.eventDate = {
      gte: now,
      lte: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
    };
  }

  if (filters.when === "custom" && filters.dateFrom) {
    const from = new Date(filters.dateFrom);
    const to = filters.dateTo ? new Date(filters.dateTo) : undefined;

    if (!Number.isNaN(from.getTime())) {
      where.eventDate = {
        gte: from,
        ...(to && !Number.isNaN(to.getTime()) ? { lte: to } : {}),
      };
    }
  }

  return where;
}

export function buildEventOrderBy(filters: EventFiltersInput): Prisma.EventOrderByWithRelationInput[] {
  if (filters.sort === "date") {
    return [{ eventDate: "asc" }];
  }

  if (filters.sort === "price_asc") {
    return [{ priceCents: "asc" }, { eventDate: "asc" }];
  }

  if (filters.sort === "price_desc") {
    return [{ priceCents: "desc" }, { eventDate: "asc" }];
  }

  return [{ isFeatured: "desc" }, { eventDate: "asc" }];
}
