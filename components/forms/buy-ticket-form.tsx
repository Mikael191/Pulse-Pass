"use client";

import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { clamp, formatMoney } from "@/lib/formatters";

type BuyTicketFormProps = {
  eventId: string;
  priceCents: number;
  availableTickets: number;
};

export function BuyTicketForm({ eventId, priceCents, availableTickets }: BuyTicketFormProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const maxAllowed = useMemo(() => Math.min(availableTickets, 8), [availableTickets]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (availableTickets <= 0) {
      setError("Este evento esta esgotado.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId, quantity }),
      });

      const payload = await response.json();

      if (response.status === 401) {
        router.push(`/entrar?next=${encodeURIComponent(pathname)}`);
        return;
      }

      if (!response.ok) {
        setError(payload.message ?? "Nao foi possivel concluir a compra.");
        return;
      }

      setMessage("Compra confirmada! Seu pedido ja esta no painel.");
      router.refresh();
    } catch {
      setError("Falha de rede. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  const total = priceCents * quantity;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-zinc-700/80 bg-zinc-950/60 p-5">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Compra rapida</p>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-400">Selecione a quantidade</p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((current) => clamp(current - 1, 1, maxAllowed))}
              className="h-9 w-9 rounded-full border border-zinc-700 text-zinc-200"
            >
              -
            </button>
            <span className="w-8 text-center text-lg font-semibold text-zinc-100">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((current) => clamp(current + 1, 1, maxAllowed))}
              className="h-9 w-9 rounded-full border border-zinc-700 text-zinc-200"
            >
              +
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Total</p>
          <p className="text-2xl font-bold text-orange-300">{formatMoney(total)}</p>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || availableTickets <= 0}
        className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Processando..." : "Confirmar compra"}
      </button>

      <p className="text-xs text-zinc-500">Limite de 8 ingressos por compra.</p>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
    </form>
  );
}

