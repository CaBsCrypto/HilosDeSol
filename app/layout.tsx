import type { Metadata } from "next";
import { Lora, Open_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Hilosdesol — Ropita hecha a mano | Slow Fashion',
  description: 'Ropita hecha a mano 100% lana. Encargos según talla, color o largo. Busca tu diseño favorito y te lo tejemos. Slow fashion artesanal.',
  keywords: ['hilosdesol', 'crochet', 'hecho a mano', 'slow fashion', 'ropa artesanal', 'lana', 'tejido artesanal'],
  openGraph: {
    title: 'Hilosdesol — Ropita hecha a mano',
    description: 'Ropita hecha a mano 100% lana. Encargos según talla, color o largo.',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${lora.variable} ${openSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
