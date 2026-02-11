"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const initialState = {
  title: "",
  description: "",
  venue: "",
  city: "",
  category: "",
  eventDate: "",
  bannerUrl: "",
  price: "",
  totalTickets: "",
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

    const priceCents = Math.round(Number(form.price) * 100);

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          venue: form.venue,
          city: form.city,
          category: form.category,
          eventDate: form.eventDate,
          bannerUrl: form.bannerUrl,
          priceCents,
          totalTickets: Number(form.totalTickets),
          isFeatured: form.isFeatured,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Nao foi possivel criar o evento.");
        return;
      }

      setSuccess("Evento criado com sucesso.");
      setForm(initialState);
      router.refresh();
    } catch {
      setError("Falha de rede. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-zinc-700 bg-zinc-900/70 p-5">
      <h2 className="font-display text-4xl text-zinc-100">Novo evento</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Titulo</span>
          <input
            type="text"
            required
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Descricao</span>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Cidade</span>
          <input
            type="text"
            required
            value={form.city}
            onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Local</span>
          <input
            type="text"
            required
            value={form.venue}
            onChange={(event) => setForm((current) => ({ ...current, venue: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Categoria</span>
          <input
            type="text"
            required
            value={form.category}
            onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Data e hora</span>
          <input
            type="datetime-local"
            required
            value={form.eventDate}
            onChange={(event) => setForm((current) => ({ ...current, eventDate: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Preco (R$)</span>
          <input
            type="number"
            required
            min="10"
            step="0.01"
            value={form.price}
            onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Ingressos totais</span>
          <input
            type="number"
            required
            min="10"
            value={form.totalTickets}
            onChange={(event) => setForm((current) => ({ ...current, totalTickets: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">URL do banner</span>
          <input
            type="url"
            required
            value={form.bannerUrl}
            onChange={(event) => setForm((current) => ({ ...current, bannerUrl: event.target.value }))}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3 text-zinc-100 outline-none focus:border-cyan-300"
          />
        </label>
      </div>

      <label className="flex items-center gap-3 text-sm text-zinc-300">
        <input
          type="checkbox"
          checked={form.isFeatured}
          onChange={(event) => setForm((current) => ({ ...current, isFeatured: event.target.checked }))}
          className="h-4 w-4 rounded border-zinc-600 bg-zinc-800"
        />
        Destacar evento na home
      </label>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-300">{success}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-cyan-300 disabled:opacity-60"
      >
        {isLoading ? "Salvando..." : "Criar evento"}
      </button>
    </form>
  );
}

