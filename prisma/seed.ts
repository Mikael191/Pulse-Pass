import { hash } from "bcryptjs";
import { prisma } from "../lib/prisma";

type SeedEvent = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  venue: string;
  city: string;
  state: string;
  category: "SHOW" | "FESTIVAL";
  eventDate: Date;
  endDate: Date;
  bannerUrl: string;
  mapUrl: string;
  refundPolicy: string;
  lotLabel: string;
  priceCents: number;
  totalTickets: number;
  ticketsSold: number;
  isFeatured: boolean;
};

const sampleEvents: SeedEvent[] = [
  {
    title: "Aurora 90s Revival",
    slug: "aurora-90s-revival",
    summary: "Noite dedicada à pista dos anos 90, com DJs convidados e set estendido até 4h.",
    description:
      "A Aurora 90s Revival ocupa o salão principal da Audio com iluminação inspirada em clubs paulistanos da década de 90. O bar abre às 20h e o primeiro DJ sobe às 21h30. A programação termina às 4h, com última entrada até 1h30.",
    venue: "Audio",
    city: "São Paulo",
    state: "SP",
    category: "SHOW",
    eventDate: new Date("2026-05-16T23:30:00.000Z"),
    endDate: new Date("2026-05-17T07:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Audio+S%C3%A3o+Paulo",
    refundPolicy: "Reembolso integral em até 7 dias após a compra, respeitando o limite de 48h antes do evento.",
    lotLabel: "2º lote",
    priceCents: 16000,
    totalTickets: 1800,
    ticketsSold: 1140,
    isFeatured: true,
  },
  {
    title: "Maré Alta Festival",
    slug: "mare-alta-festival",
    summary: "Dois palcos na Marina da Glória com atrações independentes e artistas já consolidados.",
    description:
      "O Maré Alta Festival reúne 18 atrações em dois palcos, com início às 15h e encerramento à meia-noite. A estrutura inclui praça de alimentação, área coberta e guarda-volumes. Menores de 16 anos entram apenas acompanhados.",
    venue: "Marina da Glória",
    city: "Rio de Janeiro",
    state: "RJ",
    category: "FESTIVAL",
    eventDate: new Date("2026-06-13T18:00:00.000Z"),
    endDate: new Date("2026-06-14T03:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Marina+da+Gl%C3%B3ria+Rio+de+Janeiro",
    refundPolicy: "Cancelamentos com 100% de reembolso até 10 dias antes. Após esse prazo, o valor fica como crédito por 12 meses.",
    lotLabel: "Lote promocional",
    priceCents: 22000,
    totalTickets: 6000,
    ticketsSold: 3580,
    isFeatured: true,
  },
  {
    title: "Clube da Esquina ao Vivo",
    slug: "clube-da-esquina-ao-vivo",
    summary: "Tributo contemporâneo ao repertório mineiro, com orquestra de câmara e banda base.",
    description:
      "Apresentação especial no Grande Teatro Cemig Palácio das Artes, com arranjos inéditos para 14 músicos. Portões abrem às 19h e o espetáculo começa pontualmente às 20h. Assentos marcados por setor.",
    venue: "Palácio das Artes",
    city: "Belo Horizonte",
    state: "MG",
    category: "SHOW",
    eventDate: new Date("2026-07-04T23:00:00.000Z"),
    endDate: new Date("2026-07-05T01:30:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Pal%C3%A1cio+das+Artes+Belo+Horizonte",
    refundPolicy: "Arrependimento de compra em até 7 dias. Após esse período, é permitido transferir o ingresso para outro titular.",
    lotLabel: "Plateia central",
    priceCents: 14500,
    totalTickets: 1700,
    ticketsSold: 900,
    isFeatured: false,
  },
  {
    title: "Noite Eletrônica no Cais",
    slug: "noite-eletronica-no-cais",
    summary: "Line-up de house e techno melódico na área externa do Cais Embarcadero.",
    description:
      "Evento ao ar livre com pista única e sistema de som de alta definição. A casa oferece lockers, chapelaria e operação de bar durante toda a noite. Em caso de chuva forte, o evento é remarcado.",
    venue: "Cais Embarcadero",
    city: "Porto Alegre",
    state: "RS",
    category: "FESTIVAL",
    eventDate: new Date("2026-08-15T22:00:00.000Z"),
    endDate: new Date("2026-08-16T08:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Cais+Embarcadero+Porto+Alegre",
    refundPolicy: "Reembolso disponível até 72h antes do início. Depois desse prazo, apenas transferência de titularidade.",
    lotLabel: "1º lote",
    priceCents: 13000,
    totalTickets: 2400,
    ticketsSold: 820,
    isFeatured: false,
  },
  {
    title: "Verão Independente Curitiba",
    slug: "verao-independente-curitiba",
    summary: "Festival de bandas autorais com seis shows em sequência e intervalo entre palcos.",
    description:
      "O festival acontece na Pedreira Paulo Leminski e prioriza artistas independentes do Sul e Sudeste. Abertura dos portões às 14h com programação até 23h. Haverá praça de alimentação com opções vegetarianas.",
    venue: "Pedreira Paulo Leminski",
    city: "Curitiba",
    state: "PR",
    category: "FESTIVAL",
    eventDate: new Date("2026-09-12T17:00:00.000Z"),
    endDate: new Date("2026-09-13T02:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Pedreira+Paulo+Leminski+Curitiba",
    refundPolicy: "Direito de arrependimento válido por 7 dias após a compra. Depois disso, apenas em caso de cancelamento oficial.",
    lotLabel: "3º lote",
    priceCents: 9800,
    totalTickets: 5200,
    ticketsSold: 3010,
    isFeatured: false,
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@pulsepass.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin@123456";
  const passwordHash = await hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Admin PulsePass",
      passwordHash,
      role: "ADMIN",
    },
    create: {
      name: "Admin PulsePass",
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const event of sampleEvents) {
    await prisma.event.upsert({
      where: { slug: event.slug },
      update: event,
      create: event,
    });
  }

  console.log("Seed finalizado: admin e eventos atualizados.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
