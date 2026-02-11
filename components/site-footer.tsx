import Link from "next/link";

const links = [
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/reembolso", label: "Reembolso" },
  { href: "/suporte", label: "Suporte" },
  { href: "/sobre", label: "Sobre" },
];

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-[var(--border)] bg-[rgba(5,7,14,0.92)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="space-y-2">
          <p className="font-display text-3xl leading-none">PulsePass</p>
          <p className="max-w-md text-sm muted">
            Venda oficial de ingressos com confirmação imediata e suporte por e-mail em até 1 dia útil.
          </p>
        </div>

        <nav aria-label="Links institucionais" className="flex flex-wrap gap-3 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[var(--border)] px-3 py-1.5 transition hover:border-cyan-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
