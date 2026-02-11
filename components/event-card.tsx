import Image from "next/image";
import Link from "next/link";
import type { Event } from "@prisma/client";
import { formatDateShort, formatMoney, formatNumber } from "@/lib/formatters";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);

  return (
    <article className="surface overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative h-48 w-full">
        <Image
          src={event.bannerUrl}
          alt={`Capa do evento ${event.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-cyan-200/50 bg-slate-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-100">
          {event.category === "SHOW" ? "Show" : "Festival"}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold leading-tight text-[var(--text)]">{event.title}</h3>
          <p className="mt-1 text-sm muted">{event.summary}</p>
        </div>

        <dl className="space-y-1 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="muted">Data</dt>
            <dd>{formatDateShort(event.eventDate)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="muted">Local</dt>
            <dd className="text-right">
              {event.city} • {event.venue}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="muted">Preço</dt>
            <dd className="font-semibold text-orange-300">{formatMoney(event.priceCents)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="muted">Disponibilidade</dt>
            <dd className="text-right text-sm">
              {availableTickets > 0
                ? `${formatNumber(availableTickets)} disponíveis neste lote`
                : "Lote esgotado"}
            </dd>
          </div>
        </dl>

        <Link href={`/eventos/${event.slug}`} className="btn-secondary w-full">
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}
