"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatDateShort, formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";

type CheckoutFlowProps = {
  defaultName: string;
  defaultEmail: string;
};

export function CheckoutFlow({ defaultName, defaultEmail }: CheckoutFlowProps) {
  const router = useRouter();
  const { items, subtotalCents, clearCart, isHydrated } = useCart();

  const [step, setStep] = useState<1 | 2>(1);
  const [buyerName, setBuyerName] = useState(defaultName);
  const [buyerEmail, setBuyerEmail] = useState(defaultEmail);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const serviceFeeCents = useMemo(() => Math.round(subtotalCents * 0.08), [subtotalCents]);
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
      <section className="surface p-6">
        <h2 className="font-display text-5xl">Seu carrinho está vazio</h2>
        <p className="mt-2 text-sm muted">
          Escolha um evento antes de seguir para o checkout.
        </p>
        <Link href="/eventos" className="btn-primary mt-5">
          Ver agenda
        </Link>
      </section>
    );
  }

  async function handleCheckout() {
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName,
          buyerEmail,
          paymentMethod: "card",
          items: items.map((item) => ({
            eventId: item.eventId,
            quantity: item.quantity,
          })),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Não foi possível concluir seu pagamento.");
        return;
      }

      clearCart();
      router.push(`/pedido/${payload.orderId}`);
    } catch {
      setError("Falha de conexão. Confira sua internet e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="surface p-6">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-[0.16em] muted">Checkout</p>
          <h1 className="font-display text-6xl leading-[0.9]">Finalizar pedido</h1>
          <p className="text-sm muted">
            Etapa {step} de 2. Seus ingressos são enviados na hora para a página do pedido.
          </p>
        </header>

        {step === 1 ? (
          <form
            className="mt-6 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!buyerName.trim() || !buyerEmail.trim()) {
                setError("Preencha nome e e-mail para continuar.");
                return;
              }

              setStep(2);
              setError(null);
            }}
          >
            <div className="space-y-2">
              <label htmlFor="buyerName" className="text-xs uppercase tracking-[0.16em] muted">
                Nome do comprador
              </label>
              <input
                id="buyerName"
                className="form-field"
                value={buyerName}
                onChange={(event) => setBuyerName(event.target.value)}
                placeholder="Ex.: Ana Beatriz Souza"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="buyerEmail" className="text-xs uppercase tracking-[0.16em] muted">
                E-mail para envio
              </label>
              <input
                id="buyerEmail"
                type="email"
                className="form-field"
                value={buyerEmail}
                onChange={(event) => setBuyerEmail(event.target.value)}
                placeholder="você@email.com"
                required
              />
              <p className="text-xs muted">
                Enviamos atualizações de horário, portões e eventuais mudanças por esse e-mail.
              </p>
            </div>

            {error ? <p className="text-sm text-red-300">{error}</p> : null}

            <button type="submit" className="btn-primary">
              Revisar pedido
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 text-sm">
              <p className="font-semibold">Dados do comprador</p>
              <p className="muted">{buyerName}</p>
              <p className="muted">{buyerEmail}</p>
              <button
                type="button"
                className="mt-2 text-cyan-200 underline underline-offset-4"
                onClick={() => setStep(1)}
              >
                Editar
              </button>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 text-sm">
              <p className="font-semibold">Pagamento (simulado)</p>
              <p className="muted">
                Integração preparada para Stripe. Neste ambiente, o pagamento é confirmado em modo de teste.
              </p>
            </div>

            {error ? <p className="text-sm text-red-300">{error}</p> : null}

            <button
              type="button"
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isLoading}
              onClick={handleCheckout}
            >
              {isLoading ? "Processando pagamento..." : "Confirmar e pagar"}
            </button>
          </div>
        )}
      </section>

      <aside className="surface p-6">
        <h2 className="font-display text-5xl">Resumo</h2>
        <div className="mt-4 space-y-4">
          {items.map((item) => (
            <div key={item.eventId} className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm muted">
                {formatDateShort(new Date(item.eventDateIso))} • {item.city}
              </p>
              <p className="text-sm muted">
                {item.quantity} x {formatMoney(item.unitPriceCents)}
              </p>
            </div>
          ))}
        </div>

        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="muted">Subtotal</dt>
            <dd>{formatMoney(subtotalCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="muted">Taxa de serviço</dt>
            <dd>{formatMoney(serviceFeeCents)}</dd>
          </div>
          <div className="flex justify-between text-base font-bold">
            <dt>Total</dt>
            <dd className="text-orange-300">{formatMoney(totalCents)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
