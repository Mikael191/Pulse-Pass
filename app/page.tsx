import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeHero } from "@/components/hero";
import { EventCard } from "@/components/event-card";

export default async function HomePage() {
  const now = new Date();

  const [featuredEvents, upcomingEvents] = await Promise.all([
    prisma.event.findMany({
      where: {
        eventDate: { gte: now },
        isFeatured: true,
      },
      orderBy: { eventDate: "asc" },
      take: 3,
    }),
    prisma.event.findMany({
      where: {
        eventDate: { gte: now },
      },
      orderBy: { eventDate: "asc" },
      take: 6,
    }),
  ]);

  return (
    <div className="space-y-10">
      <HomeHero featuredEvents={featuredEvents} />

      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Selecao curada</p>
            <h2 className="font-display text-5xl text-zinc-100">PROXIMOS EVENTOS</h2>
          </div>
          <Link
            href="/eventos"
            className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200 hover:text-cyan-100"
          >
            Ver todos
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-zinc-300">
            Ainda nao existem eventos cadastrados.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

