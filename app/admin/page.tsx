import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/formatters";
import { CreateEventForm } from "@/components/forms/create-event-form";

export const metadata: Metadata = {
  title: "Admin",
  description: "Cadastre e acompanhe eventos da agenda PulsePass.",
};

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/entrar?next=/admin");
  }

  if (user.role !== "ADMIN") {
    redirect("/meus-ingressos");
  }

  const events = await prisma.event.findMany({
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section>
        <CreateEventForm />
      </section>

      <section className="surface p-5">
        <p className="label">Eventos recentes</p>
        <h2 className="font-[var(--font-sora)] text-2xl font-semibold text-slate-900">Catálogo</h2>

        <div className="mt-4 space-y-3">
          {events.map((event) => {
            const availableTickets = Math.max(event.totalTickets - event.ticketsSold, 0);

            return (
              <article key={event.id} className="surface-soft p-4">
                <p className="font-semibold">{event.title}</p>
                <p className="text-sm muted">
                  {event.city} ({event.state}) • {event.venue}
                </p>
                <p className="text-sm muted">{formatDateTime(event.eventDate)}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-[var(--color-accent)]">{formatMoney(event.priceCents)}</span>
                  <span className="muted">
                    {formatNumber(availableTickets)} disponíveis de {formatNumber(event.totalTickets)}
                  </span>
                </div>
              </article>
            );
          })}

          {events.length === 0 ? <p className="text-sm muted">Nenhum evento cadastrado até agora.</p> : null}
        </div>
      </section>
    </div>
  );
}
