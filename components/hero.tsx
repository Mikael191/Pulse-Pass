import Link from "next/link";
import type { Event } from "@prisma/client";
import { formatDateShort, formatMoney } from "@/lib/formatters";

type HomeHeroProps = {
  featuredEvents: Event[];
};

export function HomeHero({ featuredEvents }: HomeHeroProps) {
  const highlight = featuredEvents[0];

  return (
    <section className="surface relative overflow-hidden p-6 md:p-9">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-6 h-52 w-52 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute -right-16 bottom-2 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
      </div>

      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <span className="pill">PulsePass • Agenda oficial</span>
          <div className="space-y-3">
            <h1 className="font-display text-7xl leading-[0.88] md:text-8xl">
              Ingressos com informação clara, do jeito que deveria ser.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
              Confira lotes, política de reembolso e detalhes reais de cada evento antes de comprar.
              Sem texto inflado, sem promessa vaga.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/eventos" className="btn-primary">
              Ver agenda
            </Link>
            <Link href="/criar-conta" className="btn-secondary">
              Criar conta
            </Link>
          </div>
        </div>

        {highlight ? (
          <aside className="panel self-end p-5">
            <p className="text-xs uppercase tracking-[0.16em] muted">Destaque da semana</p>
            <h2 className="mt-2 text-2xl font-semibold">{highlight.title}</h2>
            <p className="mt-1 text-sm muted">{highlight.city} • {highlight.venue}</p>
            <p className="text-sm muted">{formatDateShort(highlight.eventDate)}</p>
            <p className="mt-3 text-lg font-semibold text-orange-300">{formatMoney(highlight.priceCents)}</p>
            <Link href={`/eventos/${highlight.slug}`} className="btn-secondary mt-4 w-full">
              Ver evento
            </Link>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
