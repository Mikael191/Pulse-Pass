import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeHero } from "@/components/hero";
import { EventCard } from "@/components/event-card";
import { HowItWorks } from "@/components/how-it-works";
import { CATEGORY_OPTIONS } from "@/lib/marketplace";

export const metadata: Metadata = {
  title: "Ingressos para eventos",
  description: "Encontre eventos por cidade e categoria, compre online e receba ingresso com QR Code.",
};

export const revalidate = 120;

const collectionLinks = [
  { href: "/eventos?when=today", label: "Hoje" },
  { href: "/eventos?when=weekend", label: "Fim de semana" },
  { href: "/eventos?price=free", label: "Grátis" },
  { href: "/eventos?category=SHOW", label: "Festas e shows" },
  { href: "/eventos?category=COURSE", label: "Cursos" },
];

export default async function HomePage() {
  const now = new Date();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const [featuredEvents, upcomingEvents, recentOrderItems] = await Promise.all([
    prisma.event.findMany({
      where: {
        eventDate: { gte: now },
        isFeatured: true,
      },
      orderBy: { eventDate: "asc" },
      take: 4,
    }),
    prisma.event.findMany({
      where: { eventDate: { gte: now } },
      orderBy: [{ isFeatured: "desc" }, { eventDate: "asc" }],
      take: 8,
    }),
    prisma.orderItem.findMany({
      where: {
        createdAt: { gte: dayAgo },
        eventDate: { gte: now },
      },
      include: {
        event: true,
      },
      orderBy: { createdAt: "desc" },
      take: 80,
    }),
  ]);

  const trendingMap = new Map<
    string,
    {
      event: (typeof recentOrderItems)[number]["event"];
      quantity: number;
    }
  >();

  for (const item of recentOrderItems) {
    const current = trendingMap.get(item.eventId);
    if (!current) {
      trendingMap.set(item.eventId, { event: item.event, quantity: item.quantity });
      continue;
    }
    current.quantity += item.quantity;
  }

  const trendingEvents = Array.from(trendingMap.values())
    .sort((a, b) => b.quantity - a.quantity)
    .map((entry) => entry.event)
    .slice(0, 6);

  return (
    <div className="space-y-10">
      <HomeHero />

      <section className="space-y-4">
        <header className="flex items-center justify-between gap-3">
          <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900">Coleções</h2>
          <Link href="/eventos" className="text-sm font-semibold text-[var(--color-accent)]">
            Ver tudo
          </Link>
        </header>
        <div className="flex flex-wrap gap-2">
          {collectionLinks.map((collection) => (
            <Link
              key={collection.label}
              href={collection.href}
              className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--color-accent)]"
            >
              {collection.label}
            </Link>
          ))}
        </div>
      </section>

      {featuredEvents.length > 0 ? (
        <section className="space-y-4">
          <header className="space-y-1">
            <p className="label">Destaques</p>
            <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900">Eventos em evidência</h2>
          </header>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        <header className="space-y-1">
          <p className="label">Tendência</p>
          <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900">
            Mais comprados nas últimas 24h
          </h2>
        </header>
        {trendingEvents.length === 0 ? (
          <div className="surface p-6 text-sm muted">
            Ainda não temos movimentação suficiente para montar este ranking.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {trendingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <header className="space-y-1">
          <p className="label">Categorias</p>
          <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900">Explore por interesse</h2>
        </header>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_OPTIONS.map((category) => (
            <Link
              key={category.value}
              href={`/eventos?category=${category.value}`}
              className="surface px-4 py-3 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              {category.label}
            </Link>
          ))}
        </div>
      </section>

      <HowItWorks />

      <section className="space-y-4">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="label">Agenda</p>
            <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900">Próximos eventos</h2>
          </div>
          <Link href="/eventos" className="text-sm font-semibold text-[var(--color-accent)]">
            Ver agenda completa
          </Link>
        </header>

        {upcomingEvents.length === 0 ? (
          <div className="surface p-6 text-sm muted">
            Não há eventos disponíveis no momento. Volte em breve para novidades.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      <section className="surface flex flex-col gap-4 bg-slate-900 p-6 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <p className="label text-slate-300">Para produtores</p>
          <h2 className="font-[var(--font-sora)] text-2xl font-bold">
            Organiza eventos? Venda ingressos na PulsePass
          </h2>
          <p className="mt-1 text-sm text-slate-200">
            Publique agenda, configure lotes e acompanhe vendas em tempo real.
          </p>
        </div>
        <Link
          href="/admin"
          className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
        >
          Criar evento
        </Link>
      </section>
    </div>
  );
}
