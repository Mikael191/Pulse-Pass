export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[rgba(4,6,12,0.9)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-2xl tracking-[0.18em] text-zinc-100">PULSEPASS</p>
        <p className="max-w-xl text-sm text-zinc-400">
          Plataforma completa para venda de ingressos com checkout rapido, controle de lotacao e painel de compras.
        </p>
      </div>
    </footer>
  );
}

