import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Como tratamos dados pessoais e históricos de compra.",
};

export default function PrivacyPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-display text-6xl leading-[0.9]">Privacidade</h1>
      <p className="text-sm leading-relaxed muted">
        Coletamos apenas os dados necessários para emissão de ingressos, confirmação de pagamento e
        envio de comunicados sobre o evento. Não vendemos dados pessoais para terceiros.
      </p>
      <p className="text-sm leading-relaxed muted">
        Você pode solicitar atualização cadastral ou remoção de conta pelo e-mail de suporte. Dados
        fiscais e de transações podem ser mantidos para cumprimento de obrigação legal.
      </p>
    </section>
  );
}
