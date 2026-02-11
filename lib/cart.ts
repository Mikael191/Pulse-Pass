export type CartItem = {
  eventId: string;
  slug: string;
  title: string;
  city: string;
  venue: string;
  state: string;
  eventDateIso: string;
  bannerUrl: string;
  unitPriceCents: number;
  quantity: number;
  lotLabel: string;
};

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((acc, item) => acc + item.unitPriceCents * item.quantity, 0);
}
