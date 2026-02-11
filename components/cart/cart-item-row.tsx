"use client";

import Image from "next/image";
import Link from "next/link";
import { clamp, formatDateShort, formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";
import type { CartItem } from "@/lib/cart";

type CartItemRowProps = {
  item: CartItem;
};

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();
  const itemTotal = item.quantity * item.unitPriceCents;

  return (
    <article className="panel grid gap-4 p-4 md:grid-cols-[130px_1fr_auto] md:items-center">
      <div className="relative h-28 overflow-hidden rounded-xl border border-[var(--border)]">
        <Image
          src={item.bannerUrl}
          alt={`Imagem do evento ${item.title}`}
          fill
          sizes="130px"
          className="object-cover"
        />
      </div>

      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">{item.lotLabel}</p>
        <h3 className="font-semibold text-[var(--text)]">{item.title}</h3>
        <p className="text-sm muted">
          {formatDateShort(new Date(item.eventDateIso))} • {item.city} ({item.state}) • {item.venue}
        </p>
        <Link
          href={`/eventos/${item.slug}`}
          className="text-sm text-cyan-200 underline underline-offset-4 hover:text-cyan-100"
        >
          Ver detalhes do evento
        </Link>
      </div>

      <div className="space-y-3 md:text-right">
        <p className="text-lg font-semibold text-orange-300">{formatMoney(itemTotal)}</p>

        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-2 py-1">
          <button
            type="button"
            aria-label={`Diminuir quantidade de ${item.title}`}
            className="grid h-7 w-7 place-items-center rounded-full border border-transparent text-sm transition hover:border-cyan-300"
            onClick={() => updateQuantity(item.eventId, clamp(item.quantity - 1, 1, 8))}
          >
            -
          </button>
          <span className="w-6 text-center text-sm font-bold" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            aria-label={`Aumentar quantidade de ${item.title}`}
            className="grid h-7 w-7 place-items-center rounded-full border border-transparent text-sm transition hover:border-cyan-300"
            onClick={() => updateQuantity(item.eventId, clamp(item.quantity + 1, 1, 8))}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="text-sm text-red-300 underline underline-offset-4 hover:text-red-200"
          onClick={() => removeItem(item.eventId)}
        >
          Remover
        </button>
      </div>
    </article>
  );
}
