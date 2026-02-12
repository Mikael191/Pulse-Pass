import Image from "next/image";
import Link from "next/link";
import type { Event } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/lib/marketplace";
import { formatDateShort, formatHour, formatMoney, formatNumber } from "@/lib/formatters";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);

  return (
    <article className="surface overflow-hidden transition hover:shadow-[var(--shadow-md)]">
      <div className="relative h-44 w-full">
        <Image
          src={event.bannerUrl}
          alt={`Capa do evento ${event.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1240px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <Badge tone="blue">{CATEGORY_LABELS[event.category]}</Badge>
          <span className="text-xs muted">
            {formatDateShort(event.eventDate)} • {formatHour(event.eventDate)}
          </span>
        </div>

        <div>
          <h3 className="line-clamp-2 text-lg font-semibold">{event.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm muted">{event.summary}</p>
        </div>

        <div className="space-y-1 text-sm">
          <p className="muted">
            {event.venue} • {event.city}
          </p>
          <p className="font-semibold text-[var(--color-accent)]">A partir de {formatMoney(event.priceCents)}</p>
          <p className="text-xs muted">
            {availableTickets > 0
              ? `${formatNumber(availableTickets)} restantes neste lote`
              : "Lote esgotado"}
          </p>
        </div>

        <Link
          href={`/eventos/${event.slug}`}
          className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--color-border-strong)] px-3 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Ver evento
        </Link>
      </div>
    </article>
  );
}
