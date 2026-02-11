"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Não foi possível entrar agora.");
        return;
      }

      const nextPath = searchParams.get("next") || "/painel";
      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Não foi possível conectar ao servidor. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.16em] muted">Acessar conta</p>
        <h1 className="font-display text-6xl leading-[0.9]">Entrar</h1>
      </header>

      <div className="space-y-2">
        <label htmlFor="email" className="text-xs uppercase tracking-[0.16em] muted">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="form-field"
          placeholder="você@email.com"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-xs uppercase tracking-[0.16em] muted">
          Senha
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="form-field"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <Link href="#" className="text-sm text-cyan-200 underline underline-offset-4">
          Esqueci minha senha
        </Link>
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
