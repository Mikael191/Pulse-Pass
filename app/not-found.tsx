import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="surface p-10 text-center">
      <p className="label">404</p>
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900 md:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-sm muted">
        Este link pode ter expirado ou o conteúdo foi removido da agenda.
      </p>
      <Link
        href="/eventos"
        className="mt-6 inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-strong)]"
      >
        Voltar para eventos
      </Link>
    </div>
  );
}
