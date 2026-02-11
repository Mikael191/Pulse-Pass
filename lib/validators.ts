import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(3, "Nome precisa ter ao menos 3 caracteres.").max(80),
  email: z.email("Email invalido.").trim().toLowerCase(),
  password: z
    .string()
    .min(6, "A senha precisa ter no minimo 6 caracteres.")
    .max(72, "A senha e longa demais."),
});

export const loginSchema = z.object({
  email: z.email("Email invalido.").trim().toLowerCase(),
  password: z.string().min(1, "Informe a senha."),
});

export const eventCreateSchema = z.object({
  title: z.string().trim().min(5, "Titulo muito curto.").max(120),
  description: z.string().trim().min(20, "Descricao muito curta.").max(3000),
  venue: z.string().trim().min(3, "Informe o local.").max(120),
  city: z.string().trim().min(2, "Informe a cidade.").max(80),
  category: z.string().trim().min(3, "Informe a categoria.").max(60),
  eventDate: z
    .string()
    .min(1, "Informe data e hora.")
    .transform((value) => new Date(value))
    .refine((date) => !Number.isNaN(date.getTime()), "Data invalida."),
  bannerUrl: z.url("Informe uma URL valida para o banner.").max(500),
  priceCents: z.coerce.number().int().min(1000, "Preco minimo de R$10,00."),
  totalTickets: z.coerce.number().int().min(10, "Minimo de 10 ingressos."),
  isFeatured: z.coerce.boolean().default(false),
});

export const orderSchema = z.object({
  eventId: z.string().cuid("Evento invalido."),
  quantity: z.coerce.number().int().min(1).max(8),
});

