import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDate, formatMoney } from "@/lib/formatters";
import { CreateEventForm } from "@/components/forms/create-event-form";

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/entrar?next=/admin");
  }

  if (user.role !== "ADMIN") {
    redirect("/painel");
  }

  const events = await prisma.event.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section>
        <CreateEventForm />
      </section>

      <section className="rounded-2xl border border-zinc-700 bg-zinc-900/70 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Ultimos eventos</p>
        <h2 className="mt-2 font-display text-5xl text-zinc-100">CATALOGO</h2>

        <div className="mt-5 space-y-3">
          {events.map((event) => (
            <article key={event.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
              <p className="font-semibold text-zinc-100">{event.title}</p>
              <p className="text-sm text-zinc-400">
                {event.city} • {event.venue}
              </p>
              <p className="text-sm text-zinc-500">{formatDate(event.eventDate)}</p>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-orange-300">{formatMoney(event.priceCents)}</span>
                <span className="text-zinc-400">
                  {event.ticketsSold}/{event.totalTickets} vendidos
                </span>
              </div>
            </article>
          ))}

          {events.length === 0 ? <p className="text-sm text-zinc-400">Nenhum evento cadastrado.</p> : null}
        </div>
      </section>
    </div>
  );
}

