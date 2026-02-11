import { randomUUID } from "node:crypto";

export function createTicketCode(eventSlug: string) {
  const prefix = eventSlug
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 6)
    .toUpperCase();

  const suffix = randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase();
  return `${prefix}-${suffix}`;
}
