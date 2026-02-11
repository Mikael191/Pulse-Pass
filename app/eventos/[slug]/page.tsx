import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, formatMoney } from "@/lib/formatters";
import { BuyTicketForm } from "@/components/forms/buy-ticket-form";

type EventDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailsPage({ params }: EventDetailsPageProps) {
  const { slug } = await params;

  const event = await prisma.event.findUnique({
    where: { slug },
  });

  if (!event) {
    notFound();
  }

  const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70">
        <div
          className="h-64 w-full bg-cover bg-center md:h-80"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.7)), url(${event.bannerUrl})`,
          }}
        />

        <div className="grid gap-7 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{event.category}</p>
            <h1 className="font-display text-6xl leading-[0.9] text-zinc-100">{event.title}</h1>
            <p className="max-w-3xl text-zinc-300">{event.description}</p>

            <dl className="grid gap-3 text-sm text-zinc-300 md:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">Data</dt>
                <dd>{formatDate(event.eventDate)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">Local</dt>
                <dd>
                  {event.city} • {event.venue}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">Preco</dt>
                <dd>{formatMoney(event.priceCents)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">Disponiveis</dt>
                <dd>{availableTickets > 0 ? `${availableTickets} ingressos` : "Esgotado"}</dd>
              </div>
            </dl>
          </div>

          <div>
            <BuyTicketForm
              eventId={event.id}
              priceCents={event.priceCents}
              availableTickets={availableTickets}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

