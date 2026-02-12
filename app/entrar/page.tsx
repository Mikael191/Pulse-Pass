import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse sua conta para acompanhar pedidos e ingressos.",
};

export default async function SignInPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/meus-ingressos");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section className="surface p-6 md:p-8">
        <LoginForm />
      </section>

      <aside className="surface p-6 md:p-8">
        <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900 md:text-3xl">
          Primeira vez por aqui?
        </h2>
        <p className="mt-3 text-sm leading-relaxed muted">
          Crie sua conta para salvar pedidos, baixar comprovantes e reenviar os ingressos quando precisar.
        </p>
        <Link
          href="/criar-conta"
          className="mt-6 inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
        >
          Criar minha conta
        </Link>
      </aside>
    </div>
  );
}
