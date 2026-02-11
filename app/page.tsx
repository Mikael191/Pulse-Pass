import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeHero } from "@/components/hero";
import { EventCard } from "@/components/event-card";
import { HowItWorks } from "@/components/how-it-works";

export const metadata: Metadata = {
  title: "Ingressos para shows e festivais",
  description:
    "Consulte a agenda da PulsePass, veja lotes disponíveis e compre ingressos com QR Code para check-in.",
};

export const dynamic = "force-dynamic";
export const revalidate = 120;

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
      where: { eventDate: { gte: now } },
      orderBy: { eventDate: "asc" },
      take: 6,
    }),
  ]);

  return (
    <div className="space-y-10">
      <HomeHero featuredEvents={featuredEvents} />

      <HowItWorks />

      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] muted">Agenda aberta</p>
            <h2 className="font-display text-6xl leading-[0.9]">Próximos eventos</h2>
          </div>
          <Link href="/eventos" className="btn-secondary">
            Ver agenda completa
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="surface p-8 text-sm muted">
            Ainda não há eventos disponíveis. Volte mais tarde para conferir novas datas.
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
