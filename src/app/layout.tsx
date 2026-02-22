import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchModal } from "@/components/layout/search-modal";
import { Providers } from "@/components/providers";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luluclothes.uy"),
  title: {
    default: "Lulu Clothes | Tienda de ropa femenina en Durazno",
    template: "%s | Lulu Clothes",
  },
  description:
    "Tienda de ropa femenina en Durazno, Uruguay. Comprá por categorías, armá tu carrito y finalizá tu pedido por WhatsApp en pocos pasos.",
  keywords: [
    "tienda de ropa",
    "moda femenina",
    "Durazno Uruguay",
    "comprar ropa online Uruguay",
    "Lulu Clothes",
  ],
  openGraph: {
    title: "Lulu Clothes",
    description:
      "Moda femenina en Durazno. Catálogo online, carrito y checkout directo por WhatsApp.",
    type: "website",
    locale: "es_UY",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-UY">
      <body className={`${inter.variable} ${playfair.variable} antialiased flex min-h-screen flex-col`}>
        <Providers />
        <Header />
        <CartDrawer />
        <SearchModal />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
