import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Confirme os dados do comprador e finalize o pagamento.",
};

export default async function CheckoutPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/entrar?next=/checkout");
  }

  return <CheckoutFlow defaultName={user.name} defaultEmail={user.email} />;
}
