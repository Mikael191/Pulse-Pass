import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/formatters";
import { AddToCartForm } from "@/components/forms/add-to-cart-form";

type EventDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 120;
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: EventDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { slug },
  });

  if (!event) {
    return {
      title: "Evento não encontrado",
    };
  }

  return {
    title: event.title,
    description: event.summary,
    openGraph: {
      title: event.title,
      description: event.summary,
      images: [{ url: event.bannerUrl }],
      type: "website",
      locale: "pt_BR",
    },
  };
}

export default async function EventDetailsPage({ params }: EventDetailsPageProps) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { slug },
  });

  if (!event) {
    notFound();
  }

  const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const schemaEvent = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.eventDate.toISOString(),
    endDate: event.endDate?.toISOString(),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue,
      address: `${event.city} - ${event.state}`,
    },
    image: [event.bannerUrl],
    description: event.summary,
    offers: {
      "@type": "Offer",
      price: (event.priceCents / 100).toFixed(2),
      priceCurrency: "BRL",
      availability:
        availableTickets > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: `${appUrl}/eventos/${event.slug}`,
    },
  };

  return (
    <div className="space-y-8">
      <Script
        id={`event-schema-${event.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaEvent) }}
      />

      <section className="surface overflow-hidden">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={event.bannerUrl}
            alt={`Banner do evento ${event.title}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
        </div>

        <div className="grid gap-7 p-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <span className="pill">{event.category === "SHOW" ? "Show" : "Festival"}</span>
            <h1 className="font-display text-6xl leading-[0.9]">{event.title}</h1>
            <p className="text-base leading-relaxed text-[var(--text-muted)]">{event.description}</p>

            <dl className="grid gap-3 text-sm md:grid-cols-2">
              <div className="panel p-3">
                <dt className="text-xs uppercase tracking-[0.14em] muted">Data e horário</dt>
                <dd className="mt-1">{formatDateTime(event.eventDate)}</dd>
              </div>
              <div className="panel p-3">
                <dt className="text-xs uppercase tracking-[0.14em] muted">Local</dt>
                <dd className="mt-1">
                  {event.venue} • {event.city} ({event.state})
                </dd>
              </div>
              <div className="panel p-3">
                <dt className="text-xs uppercase tracking-[0.14em] muted">Valor do lote</dt>
                <dd className="mt-1 font-semibold text-orange-300">{formatMoney(event.priceCents)}</dd>
              </div>
              <div className="panel p-3">
                <dt className="text-xs uppercase tracking-[0.14em] muted">Disponibilidade</dt>
                <dd className="mt-1">
                  {availableTickets > 0
                    ? `${formatNumber(availableTickets)} ingressos disponíveis neste lote`
                    : "Lote esgotado"}
                </dd>
              </div>
            </dl>

            <div className="panel space-y-2 p-4 text-sm">
              <p className="font-semibold">Política de reembolso</p>
              <p className="muted">{event.refundPolicy}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link href={event.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Abrir mapa
                </Link>
                <Link href="/reembolso" className="btn-secondary">
                  Política completa
                </Link>
              </div>
            </div>
          </div>

          <AddToCartForm
            event={{
              id: event.id,
              slug: event.slug,
              title: event.title,
              city: event.city,
              venue: event.venue,
              state: event.state,
              eventDateIso: event.eventDate.toISOString(),
              bannerUrl: event.bannerUrl,
              priceCents: event.priceCents,
              availableTickets,
              lotLabel: event.lotLabel,
            }}
          />
        </div>
      </section>
    </div>
  );
}
