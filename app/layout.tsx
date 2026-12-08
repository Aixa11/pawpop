import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Peggy } from "@/components/Peggy";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  title: "PAWPOP Social Club — firma de confianza pets en Mercado Libre",
  description:
    "Discovery, kits virtuales y análisis de materiales para mascotas. Recomendamos. Comprás en Mercado Libre. Consultá a tu vete.",
  openGraph: {
    title: "PAWPOP · Good dogs. Great finds.",
    description: "La firma de confianza en ventas pets para Mercado Libre.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
        <Peggy />
      </body>
    </html>
  );
}
