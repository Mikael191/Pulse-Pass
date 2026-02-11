import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDateTime, formatMoney } from "@/lib/formatters";

export const metadata: Metadata = {
  title: "Minha conta",
  description: "Consulte seus pedidos, ingressos e comprovantes.",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/entrar?next=/painel");
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: true,
      tickets: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.16em] muted">Conta</p>
        <h1 className="font-display text-6xl leading-[0.9]">Meus pedidos</h1>
        <p className="text-sm muted">Olá, {user.name}. Aqui ficam seus ingressos e comprovantes.</p>
      </header>

      {orders.length === 0 ? (
        <section className="surface p-8">
          <p className="text-sm muted">Você ainda não comprou ingressos.</p>
          <Link href="/eventos" className="btn-primary mt-4">
            Ver agenda
          </Link>
        </section>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] muted">Pedido</p>
                  <p className="font-mono text-sm">{order.id}</p>
                  <p className="text-sm muted">{formatDateTime(order.confirmedAt ?? order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.16em] muted">Total</p>
                  <p className="text-lg font-semibold text-orange-300">{formatMoney(order.totalCents)}</p>
                  <p className="text-sm muted">{order.tickets.length} ingresso(s)</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="panel p-3">
                    <p className="font-semibold">{item.eventTitle}</p>
                    <p className="text-sm muted">
                      {item.quantity} x {formatMoney(item.unitPriceCents)} • {item.eventVenue}, {item.eventCity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/pedido/${order.id}`} className="btn-secondary">
                  Ver ingresso
                </Link>
                <Link href={`/api/orders/${order.id}/pdf`} className="btn-secondary">
                  Baixar PDF
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
