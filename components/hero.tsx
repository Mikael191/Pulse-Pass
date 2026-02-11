import Link from "next/link";
import type { Event } from "@prisma/client";
import { formatDate } from "@/lib/formatters";

type HomeHeroProps = {
  featuredEvents: Event[];
};

export function HomeHero({ featuredEvents }: HomeHeroProps) {
  const highlight = featuredEvents[0];

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-12 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-14 bottom-0 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
            Turnes, festivais e experiencias ao vivo
          </p>
          <h1 className="font-display text-6xl leading-[0.9] tracking-[0.04em] text-zinc-50 md:text-8xl">
            VENDA E COMPRE INGRESSOS SEM ATRITO
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            Um site pronto para deploy com front e back completos: autenticacao, criacao de eventos, compra em tempo real e painel de pedidos.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/eventos"
              className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-orange-400"
            >
              Explorar agenda
            </Link>
            <Link
              href="/entrar"
              className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-zinc-100 transition hover:border-zinc-200"
            >
              Criar conta
            </Link>
          </div>
        </div>

        {highlight ? (
          <div className="rounded-2xl border border-zinc-700/70 bg-zinc-950/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Proximo destaque</p>
            <p className="mt-3 font-display text-4xl leading-[0.95] text-zinc-100">{highlight.title}</p>
            <p className="mt-3 text-sm text-zinc-300">
              {highlight.city} • {highlight.venue}
            </p>
            <p className="text-sm text-zinc-400">{formatDate(highlight.eventDate)}</p>
            <Link
              href={`/eventos/${highlight.slug}`}
              className="mt-5 inline-flex rounded-full border border-orange-400/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-200 transition hover:border-orange-200 hover:text-orange-100"
            >
              Ver ingresso
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

