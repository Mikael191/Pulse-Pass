"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CurrentUser } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";
import { CartButton } from "@/components/cart/cart-button";

export function SiteHeader() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });

        if (!isActive) {
          return;
        }

        if (!response.ok) {
          setUser(null);
          return;
        }

        const payload = await response.json();
        setUser(payload.user ?? null);
      } catch {
        if (isActive) {
          setUser(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(5,8,15,0.84)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="grid h-10 w-10 place-content-center rounded-lg bg-gradient-to-br from-orange-400 to-cyan-300 text-sm font-black text-slate-900">
            PP
          </div>
          <div>
            <p className="font-display text-3xl leading-none">PulsePass</p>
            <p className="text-[10px] uppercase tracking-[0.22em] muted group-hover:text-slate-200">
              Agenda e ingressos
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 md:gap-3">
          <Link href="/eventos" className="btn-secondary">
            Eventos
          </Link>
          <CartButton />

          {isLoading ? (
            <span className="rounded-full border border-[var(--border)] px-4 py-2 text-xs muted">
              Carregando...
            </span>
          ) : user ? (
            <>
              <Link href="/painel" className="btn-secondary">
                Minha conta
              </Link>
              {user.role === "ADMIN" ? (
                <Link href="/admin" className="btn-secondary">
                  Admin
                </Link>
              ) : null}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/entrar" className="btn-secondary">
                Entrar
              </Link>
              <Link href="/criar-conta" className="btn-primary">
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
