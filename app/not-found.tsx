import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="surface p-10 text-center">
      <p className="text-xs uppercase tracking-[0.16em] muted">404</p>
      <h1 className="font-display text-6xl leading-[0.9]">Página não encontrada</h1>
      <p className="mt-3 text-sm muted">
        O link pode ter expirado ou o conteúdo foi removido da agenda.
      </p>
      <Link href="/eventos" className="btn-primary mt-6">
        Voltar para eventos
      </Link>
    </div>
  );
}
