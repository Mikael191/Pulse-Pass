import type { Event } from "@prisma/client";

export const CITY_OPTIONS = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
  "Porto Alegre",
  "Recife",
  "Salvador",
  "Brasília",
] as const;

export const CATEGORY_LABELS = {
  SHOW: "Show",
  FESTIVAL: "Festival",
  THEATER: "Teatro",
  COURSE: "Curso",
  CONFERENCE: "Palestra",
  KIDS: "Infantil",
} as const;

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

export type TicketTier = {
  id: string;
  type: string;
  lot: string;
  priceCents: number;
  available: number;
  maxPerOrder: number;
};

type TierTemplate = {
  id: string;
  type: string;
  multiplier: number;
  capacityShare: number;
  maxPerOrder: number;
};

function buildTemplateByCategory(category: Event["category"]): TierTemplate[] {
  if (category === "SHOW") {
    return [
      { id: "pista", type: "Pista", multiplier: 1, capacityShare: 0.55, maxPerOrder: 6 },
      { id: "meia", type: "Meia-entrada", multiplier: 0.5, capacityShare: 0.25, maxPerOrder: 4 },
      { id: "vip", type: "Área VIP", multiplier: 1.8, capacityShare: 0.2, maxPerOrder: 4 },
    ];
  }

  if (category === "FESTIVAL") {
    return [
      { id: "passaporte", type: "Passaporte", multiplier: 1, capacityShare: 0.5, maxPerOrder: 6 },
      { id: "social", type: "Ingresso social", multiplier: 0.85, capacityShare: 0.35, maxPerOrder: 6 },
      { id: "meia", type: "Meia-entrada", multiplier: 0.5, capacityShare: 0.15, maxPerOrder: 4 },
    ];
  }

  if (category === "THEATER") {
    return [
      { id: "plateia", type: "Plateia", multiplier: 1, capacityShare: 0.7, maxPerOrder: 6 },
      { id: "balcao", type: "Balcão", multiplier: 0.75, capacityShare: 0.3, maxPerOrder: 4 },
    ];
  }

  if (category === "COURSE") {
    return [
      { id: "integral", type: "Inscrição integral", multiplier: 1, capacityShare: 0.8, maxPerOrder: 3 },
      { id: "estudante", type: "Inscrição estudante", multiplier: 0.65, capacityShare: 0.2, maxPerOrder: 2 },
    ];
  }

  if (category === "CONFERENCE") {
    return [
      { id: "padrao", type: "Credencial padrão", multiplier: 1, capacityShare: 0.85, maxPerOrder: 5 },
      { id: "executiva", type: "Credencial executiva", multiplier: 1.4, capacityShare: 0.15, maxPerOrder: 3 },
    ];
  }

  return [{ id: "infantil", type: "Ingresso infantil", multiplier: 1, capacityShare: 1, maxPerOrder: 6 }];
}

export function buildEventTicketTiers(
  event: Pick<Event, "category" | "lotLabel" | "priceCents" | "totalTickets" | "ticketsSold">,
): TicketTier[] {
  const templates = buildTemplateByCategory(event.category);
  const mappedCapacity = templates.slice(0, -1).reduce((acc, tier) => {
    return acc + Math.round(event.totalTickets * tier.capacityShare);
  }, 0);

  let soldRemaining = event.ticketsSold;

  return templates.map((template, index) => {
    const capacity =
      index === templates.length - 1
        ? Math.max(event.totalTickets - mappedCapacity, 0)
        : Math.round(event.totalTickets * template.capacityShare);

    const soldForTier = Math.min(capacity, soldRemaining);
    soldRemaining -= soldForTier;

    return {
      id: template.id,
      type: template.type,
      lot: event.lotLabel,
      priceCents: Math.max(Math.round(event.priceCents * template.multiplier), 0),
      available: Math.max(capacity - soldForTier, 0),
      maxPerOrder: template.maxPerOrder,
    };
  });
}

export function getTierForEvent(
  event: Pick<Event, "category" | "lotLabel" | "priceCents" | "totalTickets" | "ticketsSold">,
  tierId: string,
) {
  return buildEventTicketTiers(event).find((tier) => tier.id === tierId) ?? null;
}
