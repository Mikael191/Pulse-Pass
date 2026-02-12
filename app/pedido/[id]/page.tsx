import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { formatDateTime, formatMoney } from "@/lib/formatters";

type OrderPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Pedido confirmado",
  description: "Veja os ingressos, QR Codes e comprovante da sua compra.",
};

export default async function OrderPage({ params }: OrderPageProps) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/entrar");
  }

  const { id } = await params;

  const order = await prisma.order.findFirst({
    where: {
      id,
      userId: user.id,
    },
    include: {
      items: {
        include: {
          tickets: true,
          event: true,
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  const ticketQrEntries = await Promise.all(
    order.items.flatMap((item) =>
      item.tickets.map(async (ticket) => ({
        ...ticket,
        eventTitle: item.eventTitle,
        tierType: item.tierType,
        qrDataUrl: await QRCode.toDataURL(ticket.qrPayload, {
          margin: 1,
          width: 180,
        }),
      })),
    ),
  );

  return (
    <div className="space-y-6">
      <header className="surface p-6">
        <p className="label text-emerald-700">Pedido confirmado</p>
        <h1 className="mt-1 font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
          Seus ingressos estão prontos
        </h1>
        <p className="mt-2 text-sm muted">
          Pedido {order.id} • {formatDateTime(order.confirmedAt ?? order.createdAt)}
        </p>
        <p className="mt-1 text-sm muted">Seu ingresso fica salvo aqui e também vai para o e-mail cadastrado.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/api/orders/${order.id}/pdf`}
            className="inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
          >
            Baixar comprovante (PDF)
          </Link>
          <Link
            href="/meus-ingressos"
            className="inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Ver meus ingressos
          </Link>
        </div>
      </header>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {order.items.map((item) => (
            <article key={item.id} className="surface p-5">
              <div className="grid gap-4 md:grid-cols-[180px_1fr]">
                <div className="relative h-32 overflow-hidden rounded-xl border border-[var(--color-border)]">
                  <Image
                    src={item.event.bannerUrl}
                    alt={`Banner do evento ${item.eventTitle}`}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold">{item.eventTitle}</h2>
                  <p className="text-sm muted">
                    {item.eventVenue} • {item.eventCity}
                  </p>
                  <p className="text-sm muted">{formatDateTime(item.eventDate)}</p>
                  <p className="text-sm muted">
                    {item.tierType} • {item.lotLabel}
                  </p>
                  <p className="text-sm">
                    {item.quantity} ingresso(s) • {formatMoney(item.subtotalCents)}
                  </p>
                  <Link
                    href={`/api/orders/${order.id}/calendar?itemId=${item.id}`}
                    className="mt-2 inline-flex text-sm text-[var(--color-accent)] underline underline-offset-4"
                  >
                    Adicionar ao calendário
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="space-y-4">
          <section className="surface p-5">
            <h2 className="text-lg font-semibold">Resumo financeiro</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="muted">Subtotal</dt>
                <dd>{formatMoney(order.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="muted">Taxa de serviço</dt>
                <dd>{formatMoney(order.serviceFeeCents)}</dd>
              </div>
              <div className="flex justify-between text-base font-bold">
                <dt>Total pago</dt>
                <dd className="text-[var(--color-accent)]">{formatMoney(order.totalCents)}</dd>
              </div>
            </dl>
          </section>

          <section className="surface p-5">
            <h2 className="text-lg font-semibold">QR Code por ingresso</h2>
            <p className="mt-1 text-sm muted">Mostre o QR no celular para o check-in. Não compartilhe esse código.</p>

            <div className="mt-4 max-h-[460px] space-y-3 overflow-auto pr-1">
              {ticketQrEntries.map((ticket) => (
                <article key={ticket.id} className="surface-soft flex items-center gap-3 p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ticket.qrDataUrl}
                    alt={`QR Code do ingresso ${ticket.code}`}
                    width={90}
                    height={90}
                    className="rounded-lg border border-[var(--color-border)] bg-white p-1"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{ticket.eventTitle}</p>
                    <p className="text-xs muted">{ticket.tierType}</p>
                    <p className="text-xs muted">Código: {ticket.code}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </div>
  );
}
