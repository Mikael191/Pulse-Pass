import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartProvider } from "@/components/providers/cart-provider";
import { ToastProvider } from "@/components/ui/toast";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PulsePass",
    template: "%s | PulsePass",
  },
  description: "Marketplace de ingressos para shows, cursos, festivais e eventos presenciais.",
  openGraph: {
    title: "PulsePass",
    description: "Encontre eventos perto de você, compre online e receba ingressos com QR Code.",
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
      <body className={`${manrope.variable} ${sora.variable} antialiased`}>
        <ToastProvider>
          <CartProvider>
            <div className="page-bg min-h-screen">
              <SiteHeader />
              <main className="mx-auto w-full max-w-[1240px] px-4 py-6 md:px-6 md:py-8">{children}</main>
              <SiteFooter />
            </div>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
