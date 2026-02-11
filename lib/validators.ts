import { z } from "zod";

const categorySchema = z.enum(["SHOW", "FESTIVAL"]);
const paymentMethodSchema = z.enum(["card"]);

export const registerSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(80),
  email: z.string().trim().email("Digite um e-mail válido.").toLowerCase(),
  password: z
    .string()
    .min(8, "Sua senha precisa ter pelo menos 8 caracteres.")
    .max(72, "Sua senha ultrapassou o limite permitido.")
    .regex(/[A-Z]/, "Inclua ao menos uma letra maiúscula.")
    .regex(/[0-9]/, "Inclua ao menos um número."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Digite um e-mail válido.").toLowerCase(),
  password: z.string().min(1, "Digite sua senha."),
});

export const eventCreateSchema = z.object({
  title: z.string().trim().min(5, "Título muito curto.").max(120),
  summary: z.string().trim().min(20, "Resumo muito curto.").max(180),
  description: z.string().trim().min(60, "Descrição muito curta.").max(3000),
  venue: z.string().trim().min(3, "Informe o local.").max(120),
  city: z.string().trim().min(2, "Informe a cidade.").max(80),
  state: z.string().trim().length(2, "Use a sigla do estado.").toUpperCase(),
  category: categorySchema,
  eventDate: z
    .string()
    .min(1, "Informe a data e hora.")
    .transform((value) => new Date(value))
    .refine((date) => !Number.isNaN(date.getTime()), "Data inválida."),
  endDate: z
    .string()
    .optional()
    .transform((value) => (value ? new Date(value) : undefined))
    .refine((date) => !date || !Number.isNaN(date.getTime()), "Data final inválida."),
  bannerUrl: z.string().trim().url("Informe uma URL válida para a imagem."),
  mapUrl: z.string().trim().url("Informe um link de mapa válido."),
  refundPolicy: z.string().trim().min(20, "Detalhe a política de reembolso.").max(240),
  lotLabel: z.string().trim().min(3, "Informe o nome do lote.").max(60),
  priceCents: z.coerce.number().int().min(2500, "Preço mínimo de R$ 25,00."),
  totalTickets: z.coerce.number().int().min(50, "Mínimo de 50 ingressos."),
  ticketsSold: z.coerce.number().int().min(0).default(0),
  isFeatured: z.coerce.boolean().default(false),
});

export const cartItemSchema = z.object({
  eventId: z.string().cuid("Evento inválido."),
  quantity: z.coerce.number().int().min(1).max(8),
});

export const checkoutSchema = z.object({
  buyerName: z.string().trim().min(3, "Informe o nome do comprador.").max(80),
  buyerEmail: z.string().trim().email("Informe um e-mail válido.").toLowerCase(),
  paymentMethod: paymentMethodSchema.default("card"),
  items: z
    .array(cartItemSchema)
    .min(1, "Seu carrinho está vazio.")
    .max(20, "Limite de itens por pedido excedido."),
});

export const eventsFilterSchema = z.object({
  city: z.string().trim().optional(),
  category: z
    .enum(["SHOW", "FESTIVAL", "all"])
    .optional()
    .transform((value) => value ?? "all"),
  period: z
    .enum(["30", "90", "all"])
    .optional()
    .transform((value) => value ?? "all"),
  sort: z
    .enum(["date", "price_asc", "price_desc"])
    .optional()
    .transform((value) => value ?? "date"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type EventFiltersInput = z.infer<typeof eventsFilterSchema>;
