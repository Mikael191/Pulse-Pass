import { hash } from "bcryptjs";
import { prisma } from "../lib/prisma";

const sampleEvents = [
  {
    title: "Noite Sintetica 1984",
    slug: "noite-sintetica-1984",
    description:
      "Um mergulho nas faixas mais icônicas do synthwave com cenografia neon, laser show e pista 360.",
    venue: "Armazem 24",
    city: "Sao Paulo",
    category: "Festival",
    eventDate: new Date("2026-06-20T23:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80",
    priceCents: 18900,
    totalTickets: 1200,
    isFeatured: true,
  },
  {
    title: "Futuro Bass Arena",
    slug: "futuro-bass-arena",
    description:
      "Line-up com nomes da cena bass nacional, palco imersivo e ativações de marcas independentes.",
    venue: "Arena Atlantica",
    city: "Rio de Janeiro",
    category: "Show",
    eventDate: new Date("2026-07-12T01:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1600&q=80",
    priceCents: 14900,
    totalTickets: 2500,
    isFeatured: true,
  },
  {
    title: "Circuito Indie no Cais",
    slug: "circuito-indie-no-cais",
    description:
      "Festival de bandas independentes com dois palcos, feira criativa e experiencias gastronomicas.",
    venue: "Cais Cultural",
    city: "Recife",
    category: "Festival",
    eventDate: new Date("2026-08-03T21:00:00.000Z"),
    bannerUrl:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=80",
    priceCents: 9900,
    totalTickets: 1800,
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
      name: "Administrador PulsePass",
      passwordHash,
      role: "ADMIN",
    },
    create: {
      name: "Administrador PulsePass",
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

  console.log("Seed executado: admin + eventos iniciais prontos.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

