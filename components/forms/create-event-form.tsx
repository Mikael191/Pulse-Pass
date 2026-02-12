"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORY_OPTIONS } from "@/lib/marketplace";

const initialState = {
  title: "",
  summary: "",
  description: "",
  venue: "",
  city: "",
  state: "",
  category: "SHOW",
  eventDate: "",
  endDate: "",
  bannerUrl: "",
  mapUrl: "",
  refundPolicy: "",
  lotLabel: "",
  price: "",
  totalTickets: "",
  ticketsSold: "0",
  isFeatured: false,
};

export function CreateEventForm() {
  const router = useRouter();
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          summary: form.summary,
          description: form.description,
          venue: form.venue,
          city: form.city,
          state: form.state,
          category: form.category,
          eventDate: form.eventDate,
          endDate: form.endDate || undefined,
          bannerUrl: form.bannerUrl,
          mapUrl: form.mapUrl,
          refundPolicy: form.refundPolicy,
          lotLabel: form.lotLabel,
          priceCents: Math.round(Number(form.price) * 100),
          totalTickets: Number(form.totalTickets),
          ticketsSold: Number(form.ticketsSold),
          isFeatured: form.isFeatured,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Não foi possível cadastrar o evento.");
        return;
      }

      setSuccess("Evento cadastrado com sucesso.");
      setForm(initialState);
      router.refresh();
    } catch {
      setError("Falha de conexão. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface space-y-4 p-5">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.16em] muted">Painel de produção</p>
        <h2 className="font-display text-5xl leading-[0.9]">Novo evento</h2>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Título</span>
          <input
            required
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Resumo</span>
          <input
            required
            value={form.summary}
            onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Descrição</span>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Cidade</span>
          <input
            required
            value={form.city}
            onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">UF</span>
          <input
            required
            maxLength={2}
            value={form.state}
            onChange={(event) => setForm((current) => ({ ...current, state: event.target.value.toUpperCase() }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Local</span>
          <input
            required
            value={form.venue}
            onChange={(event) => setForm((current) => ({ ...current, venue: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Categoria</span>
          <select
            className="form-field"
            value={form.category}
            onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          >
            {CATEGORY_OPTIONS.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Lote</span>
          <input
            required
            value={form.lotLabel}
            onChange={(event) => setForm((current) => ({ ...current, lotLabel: event.target.value }))}
            className="form-field"
            placeholder="Ex.: 1º lote"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Início</span>
          <input
            type="datetime-local"
            required
            value={form.eventDate}
            onChange={(event) => setForm((current) => ({ ...current, eventDate: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Fim (opcional)</span>
          <input
            type="datetime-local"
            value={form.endDate}
            onChange={(event) => setForm((current) => ({ ...current, endDate: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Preço (R$)</span>
          <input
            type="number"
            min="25"
            step="0.01"
            required
            value={form.price}
            onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Capacidade total</span>
          <input
            type="number"
            min="50"
            required
            value={form.totalTickets}
            onChange={(event) => setForm((current) => ({ ...current, totalTickets: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Já vendidos</span>
          <input
            type="number"
            min="0"
            required
            value={form.ticketsSold}
            onChange={(event) => setForm((current) => ({ ...current, ticketsSold: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Imagem do evento</span>
          <input
            type="url"
            required
            value={form.bannerUrl}
            onChange={(event) => setForm((current) => ({ ...current, bannerUrl: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Link de mapa</span>
          <input
            type="url"
            required
            value={form.mapUrl}
            onChange={(event) => setForm((current) => ({ ...current, mapUrl: event.target.value }))}
            className="form-field"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.16em] muted">Política de reembolso (resumo)</span>
          <textarea
            required
            rows={2}
            value={form.refundPolicy}
            onChange={(event) => setForm((current) => ({ ...current, refundPolicy: event.target.value }))}
            className="form-field"
          />
        </label>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.isFeatured}
          onChange={(event) => setForm((current) => ({ ...current, isFeatured: event.target.checked }))}
        />
        Mostrar na seção de destaque da home
      </label>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-300">{success}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Salvando..." : "Cadastrar evento"}
      </button>
    </form>
  );
}
