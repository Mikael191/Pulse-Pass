import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartProvider } from "@/components/providers/cart-provider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "PulsePass",
    template: "%s | PulsePass",
  },
  description:
    "Compre ingressos para shows e festivais com informação clara de lote, política de reembolso e QR para check-in.",
  openGraph: {
    title: "PulsePass",
    description:
      "Agenda de shows e festivais com compra online e ingressos digitais com QR Code.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${bebasNeue.variable} antialiased`}>
        <CartProvider>
          <div className="site-bg min-h-screen">
            <SiteHeader />
            <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">{children}</main>
            <SiteFooter />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
