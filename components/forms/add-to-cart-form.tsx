"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import type { TicketTier } from "@/lib/marketplace";
import { formatMoney, formatNumber } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";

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
  };
  tiers: TicketTier[];
};

export function AddToCartForm({ event, tiers }: AddToCartFormProps) {
  const { items, addItem } = useCart();
  const { showToast } = useToast();
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});

  const selectedRows = useMemo(
    () =>
      tiers
        .map((tier) => {
          const quantity = selectedQuantities[tier.id] ?? 0;
          return {
            tier,
            quantity,
            subtotal: quantity * tier.priceCents,
          };
        })
        .filter((row) => row.quantity > 0),
    [selectedQuantities, tiers],
  );

  const selectedTotal = selectedRows.reduce((acc, row) => acc + row.subtotal, 0);

  function addTierToCart(tier: TicketTier) {
    const quantity = selectedQuantities[tier.id] ?? 0;
    if (quantity <= 0) {
      showToast("Escolha a quantidade antes de adicionar ao carrinho.", "info");
      return;
    }

    addItem({
      id: `${event.id}:${tier.id}`,
      eventId: event.id,
      slug: event.slug,
      title: event.title,
      city: event.city,
      venue: event.venue,
      state: event.state,
      eventDateIso: event.eventDateIso,
      bannerUrl: event.bannerUrl,
      tierId: tier.id,
      tierType: tier.type,
      lotLabel: tier.lot,
      unitPriceCents: tier.priceCents,
      quantity,
      maxPerOrder: tier.maxPerOrder,
    });

    showToast("Ingresso adicionado ao carrinho.", "success");
  }

  const cartCountForEvent = items
    .filter((item) => item.eventId === event.id)
    .reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_280px]">
      <section className="surface overflow-hidden">
        <header className="border-b border-[var(--color-border)] bg-slate-50 px-4 py-3">
          <h2 className="font-[var(--font-sora)] text-xl font-semibold">Ingressos</h2>
          <p className="mt-1 text-sm muted">
            Limite por compra exibido em cada tipo. Entrega imediata por QR Code.
          </p>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-white text-left">
                <th className="px-4 py-3 font-semibold">Tipo</th>
                <th className="px-4 py-3 font-semibold">Lote</th>
                <th className="px-4 py-3 font-semibold">Preço</th>
                <th className="px-4 py-3 font-semibold">Disponibilidade</th>
                <th className="px-4 py-3 font-semibold">Quantidade</th>
                <th className="px-4 py-3 font-semibold">Ação</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier) => (
                <tr key={tier.id} className="border-t border-[var(--color-border)]">
                  <td className="px-4 py-3">
                    <p className="font-semibold">{tier.type}</p>
                  </td>
                  <td className="px-4 py-3">{tier.lot}</td>
                  <td className="px-4 py-3 font-semibold text-[var(--color-accent)]">
                    {tier.priceCents === 0 ? "Grátis" : formatMoney(tier.priceCents)}
                  </td>
                  <td className="px-4 py-3">
                    {tier.available > 0
                      ? `${formatNumber(tier.available)} restantes neste lote`
                      : "Esgotado"}
                  </td>
                  <td className="px-4 py-3">
                    <Select
                      aria-label={`Escolher quantidade para ${tier.type}`}
                      value={String(selectedQuantities[tier.id] ?? 0)}
                      onChange={(event) =>
                        setSelectedQuantities((current) => ({
                          ...current,
                          [tier.id]: Number(event.target.value),
                        }))
                      }
                      disabled={tier.available <= 0}
                    >
                      <option value="0">0</option>
                      {Array.from({ length: Math.min(tier.available, tier.maxPerOrder) }).map((_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={tier.available <= 0}
                      onClick={() => addTierToCart(tier)}
                    >
                      Adicionar ao carrinho
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="surface sticky top-24 h-fit p-4">
        <h3 className="text-lg font-semibold">Resumo da seleção</h3>
        <p className="mt-1 text-sm muted">
          {cartCountForEvent > 0
            ? `Você já tem ${cartCountForEvent} ingresso(s) deste evento no carrinho.`
            : "Selecione a quantidade e adicione os ingressos desejados."}
        </p>

        <div className="mt-4 space-y-2">
          {selectedRows.length === 0 ? (
            <p className="text-sm muted">Nenhum ingresso selecionado.</p>
          ) : (
            selectedRows.map((row) => (
              <div key={row.tier.id} className="surface-soft p-3">
                <p className="text-sm font-semibold">{row.tier.type}</p>
                <p className="text-xs muted">
                  {row.quantity} x {row.tier.priceCents === 0 ? "Grátis" : formatMoney(row.tier.priceCents)}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 border-t border-[var(--color-border)] pt-3">
          <p className="text-sm muted">Total selecionado</p>
          <p className="text-xl font-bold text-[var(--color-accent)]">{formatMoney(selectedTotal)}</p>
        </div>

        <div className="mt-4 space-y-2">
          <Link href="/carrinho" className="block">
            <Button className="w-full">Ver carrinho</Button>
          </Link>
          <p className="text-xs muted">
            Reembolso conforme a política do evento. A confirmação também chega por e-mail.
          </p>
        </div>
      </aside>
    </div>
  );
}
