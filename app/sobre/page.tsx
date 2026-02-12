import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a proposta da PulsePass.",
};

export default function AboutPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Sobre a PulsePass</h1>
      <p className="text-sm leading-relaxed muted">
        A PulsePass nasceu para resolver o básico com cuidado: agenda organizada, preço claro,
        política transparente e ingresso fácil de usar no dia do evento.
      </p>
      <p className="text-sm leading-relaxed muted">
        Cada página de evento mostra local, horário, lote e regras de reembolso sem esconder detalhe
        importante. A ideia é simples: você decide com informação completa.
      </p>
    </section>
  );
}
