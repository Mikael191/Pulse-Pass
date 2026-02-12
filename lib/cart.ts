export type CartItem = {
  id: string;
  eventId: string;
  slug: string;
  title: string;
  city: string;
  venue: string;
  state: string;
  eventDateIso: string;
  bannerUrl: string;
  tierId: string;
  tierType: string;
  lotLabel: string;
  unitPriceCents: number;
  quantity: number;
  maxPerOrder: number;
};

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((acc, item) => acc + item.unitPriceCents * item.quantity, 0);
}
