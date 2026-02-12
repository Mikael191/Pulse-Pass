import Link from "next/link";

const footerLinks = [
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/reembolso", label: "Reembolso" },
  { href: "/suporte", label: "Suporte" },
  { href: "/sobre", label: "Sobre" },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-[var(--color-border)] bg-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 py-10 md:grid-cols-[1.2fr_0.8fr] md:px-6">
        <section className="space-y-3">
          <p className="font-[var(--font-sora)] text-xl font-bold text-[var(--color-accent)]">PulsePass</p>
          <p className="max-w-xl text-sm muted">
            Atendimento por e-mail em até 1 dia útil. Em dias de evento, pedidos com problema de
            check-in recebem prioridade até o início da atração.
          </p>
          <p className="text-sm muted">suporte@pulsepass.com.br • Segunda a sexta, 9h às 18h</p>
        </section>

        <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Links institucionais">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm hover:border-[var(--color-accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
