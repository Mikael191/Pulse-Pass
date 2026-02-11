"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { clamp, formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";

type AddToCartFormProps = {
  event: {
    id: string;
    slug: string;
    title: string;
    city: string;
    venue: string;
    state: string;
    eventDateIso: string;
    bannerUrl: string;
    priceCents: number;
    availableTickets: number;
    lotLabel: string;
  };
};

export function AddToCartForm({ event }: AddToCartFormProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxAllowed = useMemo(
    () => Math.max(1, Math.min(event.availableTickets, 8)),
    [event.availableTickets],
  );
  const totalCents = quantity * event.priceCents;
  const soldOut = event.availableTickets <= 0;

  function handleAddToCart() {
    if (soldOut) {
      setFeedback("Este lote já esgotou.");
      return;
    }

    addItem({
      eventId: event.id,
      slug: event.slug,
      title: event.title,
      city: event.city,
      venue: event.venue,
      state: event.state,
      eventDateIso: event.eventDateIso,
      bannerUrl: event.bannerUrl,
      unitPriceCents: event.priceCents,
      quantity,
      lotLabel: event.lotLabel,
    });

    setFeedback("Ingresso adicionado ao carrinho.");
  }

  return (
    <section className="panel space-y-4 p-5">
      <p className="text-xs uppercase tracking-[0.16em] muted">Seleção de ingressos</p>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm muted">Quantidade</p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              aria-label="Diminuir quantidade de ingressos"
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-sm transition hover:border-cyan-200"
              onClick={() => setQuantity((current) => clamp(current - 1, 1, maxAllowed))}
            >
              -
            </button>
            <output
              className="w-10 text-center text-lg font-semibold text-[var(--text)]"
              aria-live="polite"
            >
              {quantity}
            </output>
            <button
              type="button"
              aria-label="Aumentar quantidade de ingressos"
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-sm transition hover:border-cyan-200"
              onClick={() => setQuantity((current) => clamp(current + 1, 1, maxAllowed))}
            >
              +
            </button>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.16em] muted">Total parcial</p>
          <p className="text-2xl font-bold text-orange-300">{formatMoney(totalCents)}</p>
        </div>
      </div>

      <button
        type="button"
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
        onClick={handleAddToCart}
        disabled={soldOut}
      >
        {soldOut ? "Lote esgotado" : "Adicionar ao carrinho"}
      </button>

      <p className="text-xs muted">
        Limite de 8 ingressos por pedido. Caso precise de mais lugares, fale com o suporte.
      </p>

      {feedback ? (
        <p className="text-sm text-emerald-300">
          {feedback}{" "}
          <Link href="/carrinho" className="underline underline-offset-4">
            Ir para o carrinho
          </Link>
        </p>
      ) : null}
    </section>
  );
}
