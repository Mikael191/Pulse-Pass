import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reembolso",
  description: "Prazos e condições para cancelamento de ingressos.",
};

export default function RefundPage() {
  return (
    <section className="surface space-y-4 p-6">
      <h1 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Reembolso</h1>
      <p className="text-sm leading-relaxed muted">
        Compras online podem ser canceladas em até 7 dias após a confirmação, desde que o evento
        ainda não tenha acontecido. Alguns organizadores oferecem prazo adicional, exibido na página do evento.
      </p>
      <p className="text-sm leading-relaxed muted">
        Depois da aprovação, o estorno é feito no mesmo meio de pagamento. O prazo bancário costuma
        variar entre 5 e 10 dias úteis.
      </p>
    </section>
  );
}
