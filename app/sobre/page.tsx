import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a proposta da PulsePass.",
};

export default function AboutPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-display text-6xl leading-[0.9]">Sobre a PulsePass</h1>
      <p className="text-sm leading-relaxed muted">
        A PulsePass nasceu para resolver o básico com capricho: agenda organizada, preço claro, política
        transparente e ingresso fácil de usar no dia do evento.
      </p>
      <p className="text-sm leading-relaxed muted">
        Nosso foco é simplificar compra e check-in sem esconder informação importante. Por isso, cada
        página de evento mostra local, horário, lote e regras de reembolso de forma direta.
      </p>
    </section>
  );
}
