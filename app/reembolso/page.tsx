import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reembolso",
  description: "Prazos e condições para cancelamento de ingressos.",
};

export default function RefundPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-display text-6xl leading-[0.9]">Reembolso</h1>
      <p className="text-sm leading-relaxed muted">
        Por lei, compras online podem ser canceladas em até 7 dias após a confirmação, desde que o
        evento ainda não tenha ocorrido. Alguns organizadores também permitem cancelamento adicional,
        conforme regra exibida na página do evento.
      </p>
      <p className="text-sm leading-relaxed muted">
        Após solicitação aprovada, o estorno é processado no mesmo meio de pagamento e pode levar de
        5 a 10 dias úteis para aparecer na fatura.
      </p>
    </section>
  );
}
