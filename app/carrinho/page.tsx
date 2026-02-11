import type { Metadata } from "next";
import { CartPage } from "@/components/cart/cart-page";

export const metadata: Metadata = {
  title: "Carrinho",
  description: "Revise ingressos, ajuste quantidade e siga para o checkout.",
};

export default function CartRoutePage() {
  return <CartPage />;
}
