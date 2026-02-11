import Link from "next/link";
import type { Event } from "@prisma/client";
import { formatDate, formatMoney } from "@/lib/formatters";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const ticketsLeft = Math.max(event.totalTickets - event.ticketsSold, 0);

  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 shadow-[0_20px_45px_-30px_rgba(0,0,0,0.7)] transition hover:border-zinc-600">
      <div
        className="h-48 w-full bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.65)), url(${event.bannerUrl})` }}
      />
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">{event.category}</p>
          <h3 className="mt-2 font-display text-3xl leading-[0.92] text-zinc-100">{event.title}</h3>
        </div>

        <div className="space-y-1 text-sm text-zinc-300">
          <p>{formatDate(event.eventDate)}</p>
          <p>
            {event.city} • {event.venue}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">A partir de</p>
            <p className="text-xl font-bold text-orange-300">{formatMoney(event.priceCents)}</p>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-zinc-400">
            {ticketsLeft > 0 ? `${ticketsLeft} restantes` : "Esgotado"}
          </p>
        </div>

        <Link
          href={`/eventos/${event.slug}`}
          className="inline-flex w-full items-center justify-center rounded-xl border border-cyan-300/60 px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200 transition hover:border-cyan-200 hover:text-cyan-100"
        >
          Comprar ingresso
        </Link>
      </div>
    </article>
  );
}

