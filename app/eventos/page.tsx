import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EventCard } from "@/components/event-card";
import { EventsFilters } from "@/components/events/events-filters";
import { Pagination } from "@/components/ui/pagination";
import { buildEventOrderBy, buildEventWhere, parseEventFilters } from "@/lib/events-query";

export const metadata: Metadata = {
  title: "Agenda de eventos",
  description: "Filtre por cidade, data, preço e categoria para encontrar ingressos.",
};

export const revalidate = 120;

type EventsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PAGE_SIZE = 12;

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const rawParams = await searchParams;
  const filters = parseEventFilters(rawParams);

  const where = buildEventWhere(filters);
  const orderBy = buildEventOrderBy(filters);

  const [totalEvents, events] = await Promise.all([
    prisma.event.count({ where }),
    prisma.event.findMany({
      where,
      orderBy,
      skip: (filters.page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalEvents / PAGE_SIZE));
  const hasActiveFilters = Boolean(
    filters.q ||
      (filters.city && filters.city !== "all") ||
      filters.category !== "all" ||
      filters.when !== "all" ||
      filters.price !== "any",
  );

  const buildPageHref = (page: number) => {
    const query = new URLSearchParams();
    if (filters.q) query.set("q", filters.q);
    if (filters.city && filters.city !== "all") query.set("city", filters.city);
    if (filters.category !== "all") query.set("category", filters.category);
    if (filters.when !== "all") query.set("when", filters.when);
    if (filters.dateFrom) query.set("dateFrom", filters.dateFrom);
    if (filters.dateTo) query.set("dateTo", filters.dateTo);
    if (filters.price !== "any") query.set("price", filters.price);
    if (filters.sort !== "relevance") query.set("sort", filters.sort);
    query.set("page", String(page));
    return `/eventos?${query.toString()}`;
  };

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <p className="label">Agenda</p>
        <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
          Eventos disponíveis
        </h1>
        <p className="text-sm muted">
          Resultados encontrados: <strong>{totalEvents}</strong>
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[280px_1fr]">
        <EventsFilters
          value={{
            q: filters.q,
            city: filters.city,
            category: filters.category,
            when: filters.when,
            dateFrom: filters.dateFrom,
            dateTo: filters.dateTo,
            price: filters.price,
            sort: filters.sort,
          }}
        />

        <section className="space-y-4">
          {events.length === 0 ? (
            <div className="surface space-y-3 p-6">
              <h2 className="text-lg font-semibold">Nenhum evento encontrado</h2>
              <p className="text-sm muted">Tente mudar cidade, data ou faixa de preço para ampliar sua busca.</p>
              {hasActiveFilters ? (
                <Link
                  href="/eventos"
                  className="inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Limpar filtros
                </Link>
              ) : null}
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              <Pagination currentPage={filters.page} totalPages={totalPages} buildHref={buildPageHref} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
