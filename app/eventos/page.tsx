import type { Metadata } from "next";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { EventCard } from "@/components/event-card";
import { eventsFilterSchema } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Agenda de eventos",
  description: "Filtre por cidade, categoria, período e preço para encontrar seu próximo evento.",
};

export const dynamic = "force-dynamic";
export const revalidate = 60;

type EventsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const periodOptions = [
  { value: "all", label: "Qualquer data" },
  { value: "30", label: "Próximos 30 dias" },
  { value: "90", label: "Próximos 90 dias" },
];

const sortOptions = [
  { value: "date", label: "Data (mais próxima)" },
  { value: "price_asc", label: "Menor preço" },
  { value: "price_desc", label: "Maior preço" },
];

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const parsed = eventsFilterSchema.safeParse({
    city: typeof params.city === "string" ? params.city : undefined,
    category: typeof params.category === "string" ? params.category : undefined,
    period: typeof params.period === "string" ? params.period : undefined,
    sort: typeof params.sort === "string" ? params.sort : undefined,
  });

  const filters = parsed.success
    ? parsed.data
    : { city: undefined, category: "all", period: "all", sort: "date" };
  const now = new Date();

  const where: Prisma.EventWhereInput = {
    eventDate: { gte: now },
  };

  if (filters.city && filters.city !== "all") {
    where.city = filters.city;
  }

  if (filters.category === "SHOW" || filters.category === "FESTIVAL") {
    where.category = filters.category;
  }

  if (filters.period === "30") {
    where.eventDate = {
      gte: now,
      lte: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
    };
  }

  if (filters.period === "90") {
    where.eventDate = {
      gte: now,
      lte: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000),
    };
  }

  const orderBy: Prisma.EventOrderByWithRelationInput =
    filters.sort === "price_asc"
      ? { priceCents: "asc" }
      : filters.sort === "price_desc"
        ? { priceCents: "desc" }
        : { eventDate: "asc" };

  const [events, cityOptions] = await Promise.all([
    prisma.event.findMany({
      where,
      orderBy,
    }),
    prisma.event.findMany({
      where: { eventDate: { gte: now } },
      select: { city: true },
      distinct: ["city"],
      orderBy: { city: "asc" },
    }),
  ]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.16em] muted">Agenda</p>
        <h1 className="font-display text-6xl leading-[0.9]">Eventos disponíveis</h1>
      </header>

      <form className="surface grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-5" action="/eventos">
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.14em] muted">Cidade</span>
          <select name="city" defaultValue={filters.city ?? "all"} className="form-field">
            <option value="all">Todas</option>
            {cityOptions.map(({ city }) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.14em] muted">Categoria</span>
          <select name="category" defaultValue={filters.category} className="form-field">
            <option value="all">Todas</option>
            <option value="SHOW">Show</option>
            <option value="FESTIVAL">Festival</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.14em] muted">Período</span>
          <select name="period" defaultValue={filters.period} className="form-field">
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.14em] muted">Ordenar por</span>
          <select name="sort" defaultValue={filters.sort} className="form-field">
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end gap-3">
          <button type="submit" className="btn-primary w-full">
            Aplicar filtros
          </button>
        </div>
      </form>

      {events.length === 0 ? (
        <div className="surface p-8 text-sm muted">
          Nenhum evento encontrado com os filtros atuais. Tente ampliar o período ou remover a cidade.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
