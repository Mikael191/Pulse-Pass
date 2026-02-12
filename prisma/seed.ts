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
  category: "SHOW" | "FESTIVAL" | "THEATER" | "COURSE" | "CONFERENCE" | "KIDS";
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
    title: "Noite no Mirante: Liniker em São Paulo",
    slug: "noite-no-mirante-liniker-sao-paulo",
    summary: "Show em pé com abertura às 20h, bar interno e entrada por ordem de chegada.",
    description:
      "Liniker apresenta o repertório da nova turnê com banda completa e participação especial na metade final do show.\nA casa abre às 20h, com início previsto para 22h. O acesso principal fica na Rua Tagipuru, com fila única para pista.",
    venue: "Espaço Unimed",
    city: "São Paulo",
    state: "SP",
    category: "SHOW",
    eventDate: new Date("2026-04-18T22:00:00.000Z"),
    endDate: new Date("2026-04-19T01:30:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Espa%C3%A7o+Unimed+S%C3%A3o+Paulo",
    refundPolicy: "Cancelamento com reembolso integral em até 7 dias após a compra, respeitando 48h antes do evento.",
    lotLabel: "2º lote",
    priceCents: 18900,
    totalTickets: 8000,
    ticketsSold: 6400,
    isFeatured: true,
  },
  {
    title: "Maré de Verão Festival",
    slug: "mare-de-verao-festival",
    summary: "Dois palcos na Marina da Glória, com programação contínua das 14h à meia-noite.",
    description:
      "O festival reúne artistas independentes e nomes já conhecidos da música brasileira, com alternância entre palco principal e palco sunset.\nHá praça de alimentação coberta, guarda-volumes e pontos de água em toda a área do evento.",
    venue: "Marina da Glória",
    city: "Rio de Janeiro",
    state: "RJ",
    category: "FESTIVAL",
    eventDate: new Date("2026-05-23T17:00:00.000Z"),
    endDate: new Date("2026-05-24T03:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Marina+da+Gl%C3%B3ria+Rio+de+Janeiro",
    refundPolicy: "Cancelamento com 100% de reembolso até 10 dias antes do evento. Após esse prazo, crédito por 12 meses.",
    lotLabel: "Lote promocional",
    priceCents: 24900,
    totalTickets: 12000,
    ticketsSold: 9300,
    isFeatured: true,
  },
  {
    title: "Hamlet 2026 - Sessão Noturna",
    slug: "hamlet-2026-sessao-noturna",
    summary: "Montagem contemporânea com 2h15 de duração e intervalo de 15 minutos.",
    description:
      "Nova leitura de Hamlet dirigida por equipe paulista, com trilha ao vivo e cenário giratório.\nAssentos numerados por setor. Portas fecham 10 minutos após o início para não interromper a cena de abertura.",
    venue: "Teatro Renault",
    city: "São Paulo",
    state: "SP",
    category: "THEATER",
    eventDate: new Date("2026-06-06T23:30:00.000Z"),
    endDate: new Date("2026-06-07T02:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Teatro+Renault+S%C3%A3o+Paulo",
    refundPolicy: "Direito de arrependimento em até 7 dias após a compra. Troca de titularidade disponível até 24h antes.",
    lotLabel: "Plateia principal",
    priceCents: 14800,
    totalTickets: 1500,
    ticketsSold: 1080,
    isFeatured: true,
  },
  {
    title: "Workshop de Fotografia Urbana",
    slug: "workshop-fotografia-urbana-bh",
    summary: "Aula prática em campo com grupo reduzido e revisão de portfólio no final do dia.",
    description:
      "Encontro voltado para quem já domina o básico de câmera e quer evoluir em composição e luz de rua.\nInclui roteiro a pé no centro de BH, material de apoio digital e mentoria em grupo por 30 dias.",
    venue: "CCBB Belo Horizonte",
    city: "Belo Horizonte",
    state: "MG",
    category: "COURSE",
    eventDate: new Date("2026-03-28T12:00:00.000Z"),
    endDate: new Date("2026-03-28T21:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=CCBB+Belo+Horizonte",
    refundPolicy: "Cancelamento com reembolso integral até 5 dias antes. Após esse prazo, transferência para outra turma.",
    lotLabel: "Turma de março",
    priceCents: 7900,
    totalTickets: 120,
    ticketsSold: 74,
    isFeatured: false,
  },
  {
    title: "Conferência Produto em Escala 2026",
    slug: "conferencia-produto-em-escala-2026",
    summary: "Dois dias de palestras e painéis sobre produto, dados e operação digital.",
    description:
      "Evento focado em líderes de produto e tecnologia com trilhas paralelas e sessões de networking guiado.\nCredenciamento a partir das 8h e conteúdo principal até 19h em ambos os dias.",
    venue: "Transamerica Expo Center",
    city: "São Paulo",
    state: "SP",
    category: "CONFERENCE",
    eventDate: new Date("2026-08-20T11:00:00.000Z"),
    endDate: new Date("2026-08-21T22:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Transamerica+Expo+Center+S%C3%A3o+Paulo",
    refundPolicy: "Reembolso em até 7 dias após compra e até 15 dias antes da conferência.",
    lotLabel: "1º lote",
    priceCents: 29900,
    totalTickets: 2200,
    ticketsSold: 1320,
    isFeatured: false,
  },
  {
    title: "Domingo no Parque: Circo e Música",
    slug: "domingo-no-parque-circo-musica",
    summary: "Programação infantil com oficinas, pocket shows e espaço de descanso para famílias.",
    description:
      "Evento ao ar livre com atividades para crianças de 4 a 12 anos, incluindo laboratório de brinquedos e palco de contação de histórias.\nMenores entram somente com responsável, e o ingresso adulto acompanha o infantil.",
    venue: "Parque Barigui - Pavilhão de Eventos",
    city: "Curitiba",
    state: "PR",
    category: "KIDS",
    eventDate: new Date("2026-04-12T14:00:00.000Z"),
    endDate: new Date("2026-04-12T20:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1529634897062-4a58f4f1f69d?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Parque+Barigui+Curitiba",
    refundPolicy: "Cancelamento com reembolso total até 72h antes do início.",
    lotLabel: "Lote família",
    priceCents: 5900,
    totalTickets: 900,
    ticketsSold: 420,
    isFeatured: false,
  },
  {
    title: "Baile da Lapa com Silva",
    slug: "baile-da-lapa-com-silva",
    summary: "Noite de pop brasileiro e pista aberta com DJ residente depois do show principal.",
    description:
      "Apresentação única na Fundição Progresso, com abertura dos portões às 21h e show às 23h30.\nA casa mantém operação de bar até o encerramento e possui acesso adaptado por elevador lateral.",
    venue: "Fundição Progresso",
    city: "Rio de Janeiro",
    state: "RJ",
    category: "SHOW",
    eventDate: new Date("2026-07-11T23:30:00.000Z"),
    endDate: new Date("2026-07-12T03:30:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Fundi%C3%A7%C3%A3o+Progresso+Rio+de+Janeiro",
    refundPolicy: "Reembolso em até 7 dias após compra. Após esse prazo, somente transferência de titularidade.",
    lotLabel: "3º lote",
    priceCents: 16900,
    totalTickets: 3500,
    ticketsSold: 1800,
    isFeatured: false,
  },
  {
    title: "Festival Luz do Sul",
    slug: "festival-luz-do-sul",
    summary: "Line-up com artistas do sul do país e estrutura com duas áreas de alimentação.",
    description:
      "Festival de um dia com foco em música autoral, começando às 15h e encerrando às 23h45.\nO ingresso social exige doação de 1kg de alimento na entrada principal do auditório.",
    venue: "Auditório Araújo Vianna",
    city: "Porto Alegre",
    state: "RS",
    category: "FESTIVAL",
    eventDate: new Date("2026-09-19T18:00:00.000Z"),
    endDate: new Date("2026-09-20T02:45:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Audit%C3%B3rio+Ara%C3%BAjo+Vianna+Porto+Alegre",
    refundPolicy: "Cancelamento com reembolso total até 7 dias após compra e 5 dias antes do evento.",
    lotLabel: "2º lote",
    priceCents: 12900,
    totalTickets: 5000,
    ticketsSold: 2900,
    isFeatured: false,
  },
  {
    title: "Imersão Front-end Performance",
    slug: "imersao-frontend-performance-recife",
    summary: "Treinamento intensivo para times de produto que querem melhorar Core Web Vitals.",
    description:
      "Conteúdo prático com laboratório, auditoria de páginas reais e plano de ação para produção.\nCada participante recebe material, certificado e acesso à gravação por 60 dias.",
    venue: "Porto Digital - Apolo 235",
    city: "Recife",
    state: "PE",
    category: "COURSE",
    eventDate: new Date("2026-10-03T12:30:00.000Z"),
    endDate: new Date("2026-10-03T21:30:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Porto+Digital+Apolo+235+Recife",
    refundPolicy: "Reembolso integral até 7 dias após compra ou até 96h antes do início.",
    lotLabel: "Turma especial",
    priceCents: 11900,
    totalTickets: 180,
    ticketsSold: 96,
    isFeatured: false,
  },
  {
    title: "Simpósio Cidades Criativas",
    slug: "simposio-cidades-criativas-brasilia",
    summary: "Debates sobre cultura, mobilidade e economia local com gestores públicos e privados.",
    description:
      "Simpósio com painéis temáticos e mesas de discussão sobre políticas urbanas e impacto cultural.\nO credenciamento começa às 8h e o encerramento está previsto para 18h.",
    venue: "Centro de Convenções Ulysses",
    city: "Brasília",
    state: "DF",
    category: "CONFERENCE",
    eventDate: new Date("2026-11-14T11:00:00.000Z"),
    endDate: new Date("2026-11-14T21:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Centro+de+Conven%C3%A7%C3%B5es+Ulysses+Bras%C3%ADlia",
    refundPolicy: "Cancelamento em até 7 dias após compra. Depois disso, possibilidade de transferência.",
    lotLabel: "Lote acadêmico",
    priceCents: 13900,
    totalTickets: 1800,
    ticketsSold: 720,
    isFeatured: false,
  },
  {
    title: "Musical Elis, A Voz da Noite",
    slug: "musical-elis-a-voz-da-noite-salvador",
    summary: "Espetáculo biográfico com orquestra e direção musical ao vivo.",
    description:
      "Montagem com repertório clássico e novos arranjos para palco italiano, com duração aproximada de 2 horas.\nAbertura para o público às 19h. Não é permitido entrar com alimentos e bebidas.",
    venue: "Teatro Castro Alves",
    city: "Salvador",
    state: "BA",
    category: "THEATER",
    eventDate: new Date("2026-07-25T22:00:00.000Z"),
    endDate: new Date("2026-07-26T00:30:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1800&q=80",
    mapUrl: "https://maps.google.com/?q=Teatro+Castro+Alves+Salvador",
    refundPolicy: "Reembolso em até 7 dias após compra, observando o prazo mínimo de 48h antes da sessão.",
    lotLabel: "Balcão nobre",
    priceCents: 11200,
    totalTickets: 1300,
    ticketsSold: 760,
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
