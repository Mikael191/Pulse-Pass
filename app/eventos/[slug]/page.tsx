import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AddToCartForm } from "@/components/forms/add-to-cart-form";
import { Badge } from "@/components/ui/badge";
import { buildEventTicketTiers, CATEGORY_LABELS } from "@/lib/marketplace";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/formatters";

type EventDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 120;

export async function generateMetadata({ params }: EventDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();

  const event = await prisma.event.findUnique({
    where: { slug: decodedSlug },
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
  const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();

  const event = await prisma.event.findUnique({
    where: { slug: decodedSlug },
  });

  if (!event) {
    notFound();
  }

  const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const tiers = buildEventTicketTiers(event);
  const minTierPrice = tiers.reduce((min, tier) => Math.min(min, tier.priceCents), Number.MAX_SAFE_INTEGER);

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
      price: (minTierPrice / 100).toFixed(2),
      priceCurrency: "BRL",
      availability:
        availableTickets > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: `${appUrl}/eventos/${event.slug}`,
    },
  };

  return (
    <div className="space-y-6">
      <Script
        id={`event-schema-${event.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaEvent) }}
      />

      <section className="surface overflow-hidden p-0">
        <div className="relative h-72 w-full">
          <Image
            src={event.bannerUrl}
            alt={`Capa do evento ${event.title}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        </div>

        <div className="space-y-5 p-5 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge tone="blue">{CATEGORY_LABELS[event.category]}</Badge>
                <Badge tone="gray">{event.lotLabel}</Badge>
              </div>
              <h1 className="font-[var(--font-sora)] text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
                {event.title}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed muted">{event.summary}</p>
            </div>
            <Link
              href={`https://wa.me/?text=${encodeURIComponent(`${event.title} - ${appUrl}/eventos/${event.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Compartilhar
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="surface-soft p-3 text-sm">
              <p className="label">Data e hora</p>
              <p className="mt-1 font-medium">{formatDateTime(event.eventDate)}</p>
            </div>
            <div className="surface-soft p-3 text-sm">
              <p className="label">Local</p>
              <p className="mt-1 font-medium">{event.venue}</p>
              <p className="muted">
                {event.city} - {event.state}
              </p>
            </div>
            <div className="surface-soft p-3 text-sm">
              <p className="label">Classificação</p>
              <p className="mt-1 font-medium">16 anos</p>
              <p className="muted">Menores apenas acompanhados</p>
            </div>
            <div className="surface-soft p-3 text-sm">
              <p className="label">Disponibilidade</p>
              <p className="mt-1 font-medium">
                {availableTickets > 0 ? `${formatNumber(availableTickets)} ingressos` : "Esgotado"}
              </p>
              <p className="muted">A partir de {formatMoney(minTierPrice)}</p>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
            <article className="space-y-4">
              <div className="surface-soft p-4 text-sm leading-relaxed">
                <h2 className="text-lg font-semibold">Sobre o evento</h2>
                <p className="mt-2 whitespace-pre-line muted">{event.description}</p>
              </div>

              <div className="surface-soft p-4 text-sm">
                <h2 className="text-lg font-semibold">Informações rápidas</h2>
                <ul className="mt-2 space-y-1 muted">
                  <li>Ingresso digital com QR Code individual.</li>
                  <li>Limite por compra definido por tipo de ingresso.</li>
                  <li>Suporte de acesso até o horário de início do evento.</li>
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[var(--color-border-strong)] px-3 py-1.5 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    Ver no mapa
                  </Link>
                  <Link
                    href="/reembolso"
                    className="rounded-full border border-[var(--color-border-strong)] px-3 py-1.5 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    Política de reembolso
                  </Link>
                </div>
              </div>
            </article>

            <div className="surface-soft p-4 text-sm">
              <h2 className="text-lg font-semibold">Resumo rápido</h2>
              <p className="mt-2 muted">Confira os lotes abaixo e adicione os ingressos desejados no carrinho.</p>
              <dl className="mt-3 space-y-2">
                <div className="flex justify-between">
                  <dt className="muted">Cidade</dt>
                  <dd>{event.city}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="muted">Lote atual</dt>
                  <dd>{event.lotLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="muted">Reembolso</dt>
                  <dd className="max-w-[180px] text-right">{event.refundPolicy}</dd>
                </div>
              </dl>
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
            }}
            tiers={tiers}
          />
        </div>
      </section>
    </div>
  );
}
