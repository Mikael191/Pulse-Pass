"use client";

import Link from "next/link";
import { formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";
import { CartItemRow } from "@/components/cart/cart-item-row";

export function CartPage() {
  const { items, subtotalCents, isHydrated, clearCart } = useCart();
  const serviceFeeCents = Math.round(subtotalCents * 0.08);
  const totalCents = subtotalCents + serviceFeeCents;

  if (!isHydrated) {
    return (
      <section className="surface p-6">
        <div className="skeleton h-10 rounded-xl" />
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="surface p-8 text-center">
        <h1 className="font-display text-6xl">Carrinho vazio</h1>
        <p className="mt-2 text-sm muted">
          Ainda não há ingressos aqui. Escolha um evento na agenda para continuar.
        </p>
        <Link href="/eventos" className="btn-primary mt-6">
          Ver agenda
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-3">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-[0.16em] muted">Carrinho</p>
          <h1 className="font-display text-6xl leading-[0.9]">Revise seus ingressos</h1>
        </header>

        <div className="space-y-3">
          {items.map((item) => (
            <CartItemRow key={item.eventId} item={item} />
          ))}
        </div>
      </section>

      <aside className="surface p-6">
        <h2 className="font-display text-5xl">Resumo da compra</h2>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="muted">Subtotal</dt>
            <dd>{formatMoney(subtotalCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="muted">Taxa de serviço (8%)</dt>
            <dd>{formatMoney(serviceFeeCents)}</dd>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <dt>Total</dt>
            <dd className="text-orange-300">{formatMoney(totalCents)}</dd>
          </div>
        </dl>

        <p className="mt-4 text-xs muted">
          Você pode remover itens ou ajustar quantidade antes de finalizar.
        </p>

        <div className="mt-6 space-y-3">
          <Link href="/checkout" className="btn-primary w-full">
            Ir para checkout
          </Link>
          <button type="button" className="btn-secondary w-full" onClick={clearCart}>
            Limpar carrinho
          </button>
        </div>
      </aside>
    </div>
  );
}
