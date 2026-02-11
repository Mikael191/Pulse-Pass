"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.message ?? "Não foi possível criar sua conta.");
        return;
      }

      router.push("/painel");
      router.refresh();
    } catch {
      setError("Falha de conexão. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.16em] muted">Novo cadastro</p>
        <h1 className="font-display text-6xl leading-[0.9]">Criar conta</h1>
      </header>

      <div className="space-y-2">
        <label htmlFor="name" className="text-xs uppercase tracking-[0.16em] muted">
          Nome completo
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="form-field"
          placeholder="Ex.: Júlia Martins"
        />
      </div>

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
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="form-field"
        />
        <p className="text-xs muted">Use pelo menos 8 caracteres, com número e letra maiúscula.</p>
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Criando conta..." : "Criar conta"}
      </button>
    </form>
  );
}
