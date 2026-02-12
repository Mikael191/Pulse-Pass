import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDateShort, formatMoney } from "@/lib/formatters";

export const metadata: Metadata = {
  title: "Meus ingressos",
  description: "Consulte seus ingressos, pedidos e QR Codes por evento.",
};

type MyTicketsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function MyTicketsPage({ searchParams }: MyTicketsPageProps) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/entrar?next=/meus-ingressos");
  }

  const params = await searchParams;
  const filter = typeof params.filtro === "string" ? params.filtro : "proximos";
  const now = new Date();

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          event: {
            select: {
              slug: true,
              bannerUrl: true,
            },
          },
          tickets: {
            select: {
              id: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const normalizedItems = orders.flatMap((order) =>
    order.items.map((item) => ({
      confirmedAt: order.confirmedAt ?? order.createdAt,
      totalCents: item.subtotalCents,
      ...item,
    })),
  );

  const filteredItems = normalizedItems.filter((item) => {
    if (filter === "passados") {
      return item.eventDate < now;
    }

    if (filter === "todos") {
      return true;
    }

    return item.eventDate >= now;
  });

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="label">Minha conta</p>
        <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">Meus ingressos</h1>
        <p className="text-sm muted">Acesse seus QR Codes e comprovantes quando quiser.</p>
      </header>

      <section className="surface flex flex-wrap gap-2 p-3">
        <Link
          href="/meus-ingressos?filtro=proximos"
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
            filter === "proximos"
              ? "bg-[var(--color-accent)] text-white"
              : "border border-[var(--color-border-strong)]"
          }`}
        >
          Próximos
        </Link>
        <Link
          href="/meus-ingressos?filtro=passados"
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
            filter === "passados"
              ? "bg-[var(--color-accent)] text-white"
              : "border border-[var(--color-border-strong)]"
          }`}
        >
          Passados
        </Link>
        <Link
          href="/meus-ingressos?filtro=todos"
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
            filter === "todos"
              ? "bg-[var(--color-accent)] text-white"
              : "border border-[var(--color-border-strong)]"
          }`}
        >
          Todos
        </Link>
      </section>

      {filteredItems.length === 0 ? (
        <section className="surface p-6">
          <p className="text-sm muted">
            Nenhum ingresso encontrado neste filtro. Seu ingresso fica salvo aqui e também vai para o e-mail.
          </p>
          <Link
            href="/eventos"
            className="mt-4 inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
          >
            Ver eventos
          </Link>
        </section>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <article key={item.id} className="surface p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold">{item.eventTitle}</h2>
                  <p className="text-sm muted">
                    {item.eventVenue} • {item.eventCity}
                  </p>
                  <p className="text-sm muted">{formatDateShort(item.eventDate)}</p>
                  <p className="text-sm muted">
                    {item.tierType} • {item.lotLabel}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-[var(--color-accent)]">
                    {item.quantity} ingresso(s)
                  </p>
                  <p className="text-sm muted">{formatMoney(item.totalCents)}</p>
                  <p className="text-xs muted">{item.tickets.length} QR Code(s)</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/pedido/${item.orderId}`}
                  className="rounded-full border border-[var(--color-border-strong)] px-3 py-1.5 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Abrir ingresso
                </Link>
                <Link
                  href={`/api/orders/${item.orderId}/pdf`}
                  className="rounded-full border border-[var(--color-border-strong)] px-3 py-1.5 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Baixar PDF
                </Link>
                <Link
                  href={`/eventos/${item.event.slug}`}
                  className="rounded-full border border-[var(--color-border-strong)] px-3 py-1.5 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Ver evento
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
