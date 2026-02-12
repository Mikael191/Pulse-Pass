"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatDateShort, formatMoney } from "@/lib/formatters";
import { useCart } from "@/components/providers/cart-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

type CheckoutFlowProps = {
  defaultName: string;
  defaultEmail: string;
};

export function CheckoutFlow({ defaultName, defaultEmail }: CheckoutFlowProps) {
  const router = useRouter();
  const { showToast } = useToast();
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
        <h2 className="font-[var(--font-sora)] text-2xl font-semibold text-slate-900">
          Seu carrinho está vazio
        </h2>
        <p className="mt-2 text-sm muted">Escolha um evento antes de seguir para o checkout.</p>
        <Link
          href="/eventos"
          className="mt-5 inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
        >
          Ver eventos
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
            tierId: item.tierId,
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
      showToast("Pedido confirmado com sucesso.", "success");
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
          <p className="label">Checkout</p>
          <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
            Finalizar pedido
          </h1>
          <p className="text-sm muted">
            Etapa {step} de 2. Seus ingressos ficam salvos em Meus ingressos e também são enviados por e-mail.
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
              <label htmlFor="buyerName" className="label">
                Nome do comprador
              </label>
              <Input
                id="buyerName"
                value={buyerName}
                onChange={(event) => setBuyerName(event.target.value)}
                placeholder="Ex.: Ana Beatriz Souza"
                required
                autoComplete="name"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="buyerEmail" className="label">
                E-mail para envio
              </label>
              <Input
                id="buyerEmail"
                type="email"
                value={buyerEmail}
                onChange={(event) => setBuyerEmail(event.target.value)}
                placeholder="voce@email.com"
                required
                autoComplete="email"
              />
              <p className="text-xs muted">
                Você receberá por e-mail atualizações de acesso, horário e alterações do evento.
              </p>
            </div>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <Button type="submit">Revisar pedido</Button>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="surface-soft p-4 text-sm">
              <p className="font-semibold">Dados do comprador</p>
              <p className="muted">{buyerName}</p>
              <p className="muted">{buyerEmail}</p>
              <button
                type="button"
                className="mt-2 text-[var(--color-accent)] underline underline-offset-4"
                onClick={() => setStep(1)}
              >
                Editar dados
              </button>
            </div>

            <div className="surface-soft p-4 text-sm">
              <p className="font-semibold">Pagamento</p>
              <p className="muted">
                Ambiente de teste com cobrança simulada. A integração está separada para conexão com Stripe.
              </p>
            </div>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <Button type="button" className="w-full" isLoading={isLoading} onClick={handleCheckout}>
              Confirmar pagamento
            </Button>
          </div>
        )}
      </section>

      <aside className="surface h-fit p-6">
        <h2 className="font-[var(--font-sora)] text-2xl font-semibold text-slate-900">Resumo do pedido</h2>
        <div className="mt-4 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="surface-soft p-3">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm muted">
                {formatDateShort(new Date(item.eventDateIso))} • {item.city}
              </p>
              <p className="text-sm muted">
                {item.tierType} • {item.lotLabel}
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
            <dd className="text-[var(--color-accent)]">{formatMoney(totalCents)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
