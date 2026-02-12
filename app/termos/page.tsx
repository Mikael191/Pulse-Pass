import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Regras gerais para uso da PulsePass e compra de ingressos.",
};

export default function TermsPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Termos de uso</h1>
      <p className="text-sm leading-relaxed muted">
        Ao comprar na PulsePass, você concorda com as regras de emissão, transferência e cancelamento
        definidas para cada evento. Informações como classificação etária, abertura de portões e itens
        permitidos ficam na página do evento e valem como parte deste termo.
      </p>
      <p className="text-sm leading-relaxed muted">
        O QR Code é pessoal e dá direito a um único acesso. A revenda fora de canais autorizados pode
        levar ao bloqueio do ingresso, de acordo com a política do organizador e com a legislação vigente.
      </p>
    </section>
  );
}
