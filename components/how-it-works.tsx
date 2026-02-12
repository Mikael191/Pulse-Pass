const steps = [
  {
    title: "Compra online",
    description: "Escolha o lote, confira as regras do evento e finalize com os dados do comprador.",
  },
  {
    title: "QR entregue na hora",
    description: "Após a confirmação, cada ingresso recebe um QR Code único e fica salvo na sua conta.",
  },
  {
    title: "Check-in rápido",
    description: "No acesso ao evento, basta apresentar o QR no celular. Se preferir, baixe o PDF.",
  },
];

export function HowItWorks() {
  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <p className="label">Como funciona</p>
        <h2 className="font-[var(--font-sora)] text-3xl font-bold text-slate-900">Do carrinho ao check-in</h2>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="surface p-4">
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed muted">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
