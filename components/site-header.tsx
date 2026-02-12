"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CurrentUser } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";
import { CartButton } from "@/components/cart/cart-button";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CATEGORY_OPTIONS, CITY_OPTIONS } from "@/lib/marketplace";

function SearchForm({
  className,
  defaultCity,
  onSubmit,
}: {
  className?: string;
  defaultCity?: string;
  onSubmit?: () => void;
}) {
  return (
    <form action="/eventos" className={className} onSubmit={onSubmit}>
      <Input name="q" placeholder="Busque por evento, artista ou local" aria-label="Buscar eventos" />
      <Select name="city" defaultValue={defaultCity ?? "all"} aria-label="Selecionar cidade">
        <option value="all">Todas as cidades</option>
        {CITY_OPTIONS.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </Select>
      <input type="hidden" name="sort" value="relevance" />
      <Button type="submit" className="w-full md:w-auto">
        Buscar
      </Button>
    </form>
  );
}

export function SiteHeader() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!active) {
          return;
        }

        if (!response.ok) {
          setUser(null);
          return;
        }

        const payload = await response.json();
        setUser(payload.user ?? null);
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1240px] items-center gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="shrink-0">
          <span className="font-[var(--font-sora)] text-xl font-bold text-[var(--color-accent)]">PulsePass</span>
        </Link>

        <SearchForm className="hidden flex-1 items-center gap-2 md:flex" />

        <div className="hidden items-center gap-2 md:flex">
          <details className="relative">
            <summary className="list-none cursor-pointer rounded-full border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium hover:border-[var(--color-accent)]">
              Categorias
            </summary>
            <div className="surface absolute right-0 top-11 z-10 min-w-44 p-2">
              {CATEGORY_OPTIONS.map((category) => (
                <Link
                  key={category.value}
                  href={`/eventos?category=${category.value}`}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
                >
                  {category.label}
                </Link>
              ))}
            </div>
          </details>

          {user ? (
            <Link
              href="/meus-ingressos"
              className="rounded-full border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Meus ingressos
            </Link>
          ) : (
            <Link
              href="/entrar"
              className="rounded-full border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Entrar
            </Link>
          )}

          <CartButton />

          {user ? (
            <>
              {user.role === "ADMIN" ? (
                <Link
                  href="/admin"
                  className="rounded-full border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Admin
                </Link>
              ) : null}
              <LogoutButton />
            </>
          ) : null}

          {isLoading ? <span className="text-sm muted">Carregando...</span> : null}
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <CartButton />
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="rounded-full border border-[var(--color-border-strong)] px-3 py-2 text-sm font-semibold"
            aria-label="Abrir menu"
          >
            Menu
          </button>
        </div>
      </div>

      <Drawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} title="Navegação" side="right">
        <div className="space-y-5">
          <SearchForm className="space-y-2" onSubmit={() => setIsMenuOpen(false)} />

          <div className="space-y-2">
            <p className="label">Categorias</p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_OPTIONS.map((category) => (
                <Link
                  key={category.value}
                  href={`/eventos?category=${category.value}`}
                  className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Link
              href={user ? "/meus-ingressos" : "/entrar"}
              className="block rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              {user ? "Meus ingressos" : "Entrar"}
            </Link>
            <Link
              href="/sobre"
              className="block rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre a PulsePass
            </Link>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
