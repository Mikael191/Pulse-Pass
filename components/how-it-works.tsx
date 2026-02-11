const steps = [
  {
    title: "1. Compra",
    description:
      "Você escolhe lote e quantidade no carrinho. O resumo mostra taxa de serviço e total antes de pagar.",
  },
  {
    title: "2. Recebe QR",
    description:
      "Após confirmação, cada ingresso ganha um QR único. Tudo fica disponível na página do pedido.",
  },
  {
    title: "3. Check-in",
    description:
      "No dia do evento, apresente o QR no celular. Também é possível baixar o PDF e adicionar no calendário.",
  },
];

export function HowItWorks() {
  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.16em] muted">Como funciona</p>
        <h2 className="font-display text-6xl leading-[0.9]">Do carrinho ao portão</h2>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="panel p-5">
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed muted">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
