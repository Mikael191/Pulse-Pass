import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { RegisterForm } from "@/components/forms/register-form";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastre-se para comprar ingressos, acompanhar pedidos e acessar QR Codes.",
};

export default async function RegisterPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/painel");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section className="surface p-6 md:p-8">
        <RegisterForm />
      </section>

      <aside className="surface p-6 md:p-8">
        <h2 className="font-display text-5xl leading-[0.9]">Já tem cadastro?</h2>
        <p className="mt-3 text-sm leading-relaxed muted">
          Entre com seu e-mail para revisar pedidos antigos e baixar novamente seus ingressos.
        </p>
        <Link href="/entrar" className="btn-secondary mt-6">
          Ir para login
        </Link>
      </aside>
    </div>
  );
}
