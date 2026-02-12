"use client";

import Link from "next/link";
import { formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { Button } from "@/components/ui/button";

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
        <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
          Carrinho vazio
        </h1>
        <p className="mt-2 text-sm muted">
          Você ainda não adicionou ingressos. Escolha um evento para continuar.
        </p>
        <Link
          href="/eventos"
          className="mt-6 inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
        >
          Ver eventos
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-3">
        <header className="space-y-1">
          <p className="label">Carrinho</p>
          <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
            Revise seus ingressos
          </h1>
        </header>

        <div className="space-y-3">
          {items.map((item) => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </div>
      </section>

      <aside className="surface h-fit p-6">
        <h2 className="font-[var(--font-sora)] text-2xl font-semibold text-slate-900">Resumo da compra</h2>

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
            <dd className="text-[var(--color-accent)]">{formatMoney(totalCents)}</dd>
          </div>
        </dl>

        <p className="mt-4 text-xs muted">Você pode editar quantidades antes de finalizar o pagamento.</p>

        <div className="mt-6 space-y-3">
          <Link href="/checkout" className="block">
            <Button className="w-full">Finalizar compra</Button>
          </Link>
          <Button type="button" variant="secondary" className="w-full" onClick={clearCart}>
            Limpar carrinho
          </Button>
        </div>
      </aside>
    </div>
  );
}
