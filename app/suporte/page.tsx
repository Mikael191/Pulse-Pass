import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suporte",
  description: "Canais de atendimento da PulsePass.",
};

export default function SupportPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Suporte</h1>
      <p className="text-sm leading-relaxed muted">
        Atendimento por e-mail: <strong>suporte@pulsepass.com.br</strong>.
      </p>
      <p className="text-sm leading-relaxed muted">
        Horário de resposta: segunda a sexta, das 9h às 18h. Em dia de evento, casos de check-in
        recebem prioridade até o início da atração.
      </p>
      <p className="text-sm leading-relaxed muted">
        Para agilizar, envie número do pedido, nome do evento e uma descrição curta do problema.
      </p>
    </section>
  );
}
