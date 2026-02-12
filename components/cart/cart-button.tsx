"use client";

import Link from "next/link";
import { useCart } from "@/components/providers/cart-provider";

export function CartButton() {
  const { totalItems, isHydrated } = useCart();

  return (
    <Link
      href="/carrinho"
      className="relative inline-flex items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-white px-3 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
      aria-label="Abrir carrinho"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 4h2l2.5 11h10.5l2-8H7.5" />
        <circle cx="10" cy="19" r="1.5" />
        <circle cx="17" cy="19" r="1.5" />
      </svg>
      <span className="ml-2 hidden md:inline">Carrinho</span>
      <span
        className="absolute -right-1.5 -top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 py-0.5 text-[10px] font-bold text-white"
        aria-live="polite"
      >
        {isHydrated ? totalItems : 0}
      </span>
    </Link>
  );
}
