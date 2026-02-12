import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { RegisterForm } from "@/components/forms/register-form";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastre-se para comprar ingressos e acessar seus QR Codes.",
};

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/meus-ingressos");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section className="surface p-6 md:p-8">
        <RegisterForm />
      </section>

      <aside className="surface p-6 md:p-8">
        <h2 className="font-[var(--font-sora)] text-2xl font-bold text-slate-900 md:text-3xl">
          Já tem cadastro?
        </h2>
        <p className="mt-3 text-sm leading-relaxed muted">
          Entre com seu e-mail para revisar pedidos antigos e baixar novamente seus ingressos.
        </p>
        <Link
          href="/entrar"
          className="mt-6 inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Ir para login
        </Link>
      </aside>
    </div>
  );
}
