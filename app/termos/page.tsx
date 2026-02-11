import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Regras gerais para uso da PulsePass e compra de ingressos.",
};

export default function TermsPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-display text-6xl leading-[0.9]">Termos de uso</h1>
      <p className="text-sm leading-relaxed muted">
        Ao comprar na PulsePass, você concorda com os termos de emissão, transferência e cancelamento
        de ingressos. Cada evento pode ter regras específicas de entrada, classificação etária e itens
        permitidos, informadas na página do evento.
      </p>
      <p className="text-sm leading-relaxed muted">
        O QR Code é pessoal e válido para um único acesso. A revenda fora dos canais autorizados pode
        levar ao bloqueio do ingresso, conforme política do organizador.
      </p>
    </section>
  );
}
