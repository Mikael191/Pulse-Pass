import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { LoginForm } from "@/components/forms/login-form";
import { RegisterForm } from "@/components/forms/register-form";

export default async function SignInPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/painel");
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 md:p-8">
        <LoginForm />
      </section>

      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 md:p-8">
        <RegisterForm />
      </section>
    </div>
  );
}

