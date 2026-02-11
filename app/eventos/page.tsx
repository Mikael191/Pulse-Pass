import { prisma } from "@/lib/prisma";
import { EventCard } from "@/components/event-card";

export default async function EventsPage() {
  const events = await prisma.event.findMany({
    where: { eventDate: { gte: new Date() } },
    orderBy: { eventDate: "asc" },
  });

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Agenda completa</p>
        <h1 className="font-display text-6xl leading-[0.9] text-zinc-100">EVENTOS DISPONIVEIS</h1>
      </header>

      {events.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-zinc-300">
          Nenhum evento ativo no momento.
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

