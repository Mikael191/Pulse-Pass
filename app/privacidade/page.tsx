import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Como tratamos dados pessoais e históricos de compra.",
};

export default function PrivacyPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Privacidade</h1>
      <p className="text-sm leading-relaxed muted">
        Coletamos somente os dados necessários para liberar o ingresso, confirmar pagamento e enviar
        avisos importantes do evento. Não vendemos seus dados para terceiros.
      </p>
      <p className="text-sm leading-relaxed muted">
        Você pode solicitar atualização cadastral ou exclusão da conta pelo e-mail de suporte.
        Informações fiscais e de transações podem ser mantidas pelo período exigido por lei.
      </p>
    </section>
  );
}
