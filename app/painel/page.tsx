import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDate, formatMoney } from "@/lib/formatters";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/entrar?next=/painel");
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          event: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Conta</p>
        <h1 className="font-display text-6xl leading-[0.9] text-zinc-100">MEUS INGRESSOS</h1>
        <p className="text-zinc-300">Bem-vindo, {user.name}. Aqui ficam seus pedidos confirmados.</p>
      </header>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-zinc-300">
          <p>Voce ainda nao comprou ingressos.</p>
          <Link
            href="/eventos"
            className="mt-4 inline-flex rounded-full border border-cyan-300/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200"
          >
            Ver eventos
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Pedido</p>
                  <p className="font-mono text-sm text-zinc-300">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Total</p>
                  <p className="text-xl font-bold text-orange-300">{formatMoney(order.totalCents)}</p>
                </div>
              </div>

              <p className="mt-3 text-sm text-zinc-400">{formatDate(order.createdAt)}</p>

              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                    <p className="font-semibold text-zinc-100">{item.event.title}</p>
                    <p className="text-sm text-zinc-400">
                      {item.quantity}x ingressos • {formatMoney(item.unitPriceCents)} cada
                    </p>
                    <p className="text-sm text-zinc-300">
                      {item.event.city} • {item.event.venue}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

