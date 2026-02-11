import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suporte",
  description: "Canais de atendimento da PulsePass.",
};

export default function SupportPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-display text-6xl leading-[0.9]">Suporte</h1>
      <p className="text-sm leading-relaxed muted">
        Atendimento por e-mail: <strong>suporte@pulsepass.com.br</strong>.
      </p>
      <p className="text-sm leading-relaxed muted">
        Horário de resposta: segunda a sexta, das 9h às 18h. Em dia de evento, monitoramos casos de
        check-in até o início da atração.
      </p>
      <p className="text-sm leading-relaxed muted">
        Para agilizar, informe no contato: número do pedido, evento e descrição objetiva do problema.
      </p>
    </section>
  );
}
