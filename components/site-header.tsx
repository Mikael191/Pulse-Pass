import Link from "next/link";
import type { CurrentUser } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";

type SiteHeaderProps = {
  user: CurrentUser | null;
};

export function SiteHeader({ user }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[rgba(5,8,15,0.8)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="grid h-10 w-10 place-content-center rounded-lg bg-gradient-to-br from-orange-500 to-cyan-400 text-lg font-black text-zinc-950">
            PP
          </div>
          <div>
            <p className="font-display text-2xl leading-none tracking-[0.15em] text-zinc-100">PULSEPASS</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500 group-hover:text-zinc-300">
              tickets in motion
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3 md:gap-5">
          <Link
            href="/eventos"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 transition hover:text-white"
          >
            Eventos
          </Link>
          {user && (
            <Link
              href="/painel"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 transition hover:text-white"
            >
              Painel
            </Link>
          )}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="rounded-full border border-orange-400/80 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300 transition hover:border-orange-200 hover:text-orange-100"
            >
              Admin
            </Link>
          )}

          {!user ? (
            <Link
              href="/entrar"
              className="rounded-full bg-zinc-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 transition hover:bg-white"
            >
              Entrar
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-zinc-300 md:inline">{user.name}</span>
              <LogoutButton />
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

