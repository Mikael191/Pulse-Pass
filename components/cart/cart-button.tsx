"use client";

import Link from "next/link";
import { useCart } from "@/components/providers/cart-provider";

export function CartButton() {
  const { totalItems, isHydrated } = useCart();

  return (
    <Link
      href="/carrinho"
      className="relative rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text)] transition hover:border-cyan-300/80"
      aria-label="Abrir carrinho"
    >
      Carrinho
      <span
        className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-cyan-300 px-2 py-0.5 text-[10px] font-bold text-slate-900"
        aria-live="polite"
      >
        {isHydrated ? totalItems : 0}
      </span>
    </Link>
  );
}
