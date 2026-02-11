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
    redirect("/painel");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section className="surface p-6 md:p-8">
        <LoginForm />
      </section>

      <aside className="surface p-6 md:p-8">
        <h2 className="font-display text-5xl leading-[0.9]">Primeira vez por aqui?</h2>
        <p className="mt-3 text-sm leading-relaxed muted">
          Crie sua conta para salvar pedidos, baixar comprovantes e receber lembretes de horário no e-mail.
        </p>
        <Link href="/criar-conta" className="btn-primary mt-6">
          Criar minha conta
        </Link>
      </aside>
    </div>
  );
}
