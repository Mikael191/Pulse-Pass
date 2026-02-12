import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CITY_OPTIONS } from "@/lib/marketplace";

export function HomeHero() {
  return (
    <section className="surface overflow-hidden bg-gradient-to-r from-white to-blue-50 p-6 md:p-8">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-4">
          <p className="label">PulsePass</p>
          <h1 className="font-[var(--font-sora)] text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Encontre eventos perto de você
          </h1>
          <p className="max-w-2xl text-base text-[var(--color-text-muted)]">
            Compre online, receba o ingresso com QR Code e acompanhe tudo em Meus ingressos.
          </p>
        </div>
        <div className="hidden rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white md:block">
          Atualizado todos os dias
        </div>
      </div>

      <form
        action="/eventos"
        className="mt-6 grid gap-2 rounded-2xl border border-[var(--color-border)] bg-white p-3 md:grid-cols-[1fr_220px_auto]"
      >
        <Input name="q" placeholder="Busque por evento, artista ou local" aria-label="Buscar eventos" />
        <Select name="city" defaultValue="all" aria-label="Filtrar por cidade">
          <option value="all">Todas as cidades</option>
          {CITY_OPTIONS.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </Select>
        <Button type="submit">Ver agenda</Button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        <Link
          href="/eventos"
          className="inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Ver agenda
        </Link>
        <Link
          href="/criar-conta"
          className="inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
        >
          Criar conta
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <Link href="/eventos?when=today" className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-[var(--shadow-sm)]">
          Eventos hoje
        </Link>
        <Link href="/eventos?when=weekend" className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-[var(--shadow-sm)]">
          Fim de semana
        </Link>
        <Link href="/eventos?price=free" className="rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-[var(--shadow-sm)]">
          Eventos grátis
        </Link>
      </div>
    </section>
  );
}
