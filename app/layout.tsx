import type { Metadata } from "next";
import { Orbitron, Chakra_Petch } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron-var",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgenZeek — Marketing Digital para Bienes Raíces en Querétaro",
  description:
    "Agencia de marketing digital especializada en bienes raíces en Querétaro, México. Pauta digital, videos con IA y estrategia full service.",
  keywords: [
    "marketing digital bienes raíces",
    "agencia marketing querétaro",
    "videos IA inmobiliaria",
    "pauta digital propiedades",
  ],
  openGraph: {
    title: "AgenZeek — Marketing Digital Premium para Bienes Raíces",
    description:
      "Potencia tus ventas inmobiliarias con estrategia digital, videos con IA y pauta profesional en Querétaro.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${orbitron.variable} ${chakraPetch.variable}`}
    >
      <body className="min-h-screen antialiased overflow-x-hidden" style={{ backgroundColor: "#04060e" }}>
        {children}
      </body>
    </html>
  );
}
