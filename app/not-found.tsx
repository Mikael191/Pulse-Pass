import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-10 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">404</p>
      <h1 className="font-display text-6xl text-zinc-100">EVENTO NAO ENCONTRADO</h1>
      <p className="mt-3 text-zinc-300">Esse link pode ter expirado ou o evento foi removido.</p>
      <Link
        href="/eventos"
        className="mt-6 inline-flex rounded-full border border-cyan-300/80 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200"
      >
        Voltar para agenda
      </Link>
    </div>
  );
}

