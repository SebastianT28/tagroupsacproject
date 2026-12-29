import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Titillium_Web } from "next/font/google";
import { DevTools } from "@/components/dev-tools";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const titilliumWeb = Titillium_Web({
  variable: "--font-titillium",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://tagroup.pe"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "TAGROUP S.A.C. | Transporte de Combustibles Líquidos y Carga Pesada en Perú",
  description:
    "Empresa peruana especializada en transporte terrestre de combustibles líquidos (MATPEL) y carga pesada a nivel nacional. Monitoreo GPS 24/7 con Tracklog, sedes propias en Lima y Arequipa, homologación HODELPE Nivel de Riesgo A.",
  keywords: [
    "TAGROUP S.A.C.",
    "transporte de combustibles líquidos Perú",
    "transporte de hidrocarburos",
    "transporte de carga pesada Perú",
    "transporte MATPEL Lima Arequipa",
    "operador logístico hidrocarburos Perú",
  ],
  openGraph: {
    title: "TAGROUP S.A.C. | Gestión Excelente en Transporte y Logística",
    description:
      "Transporte seguro de hidrocarburos líquidos y carga pesada a nivel nacional. Monitoreo 24/7, sedes propias en Lima y Arequipa, homologación HODELPE Riesgo A (91/100).",
    type: "website",
    locale: "es_PE",
  },
  icons: {
    icon: [
      {
        url: "/icon-circular.png?v=2",
        type: "image/png",
        sizes: "192x192",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-circular-dark.png?v=2",
        type: "image/png",
        sizes: "192x192",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon-circular.png?v=2",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    shortcut: ["/icon-circular.png?v=2"],
    apple: [
      {
        url: "/apple-icon-circular.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TAGROUP S.A.C.",
  legalName: "TAGROUP S.A.C.",
  taxID: "20610894331",
  description:
    "Transporte terrestre de combustibles líquidos (hidrocarburos / MATPEL) y transporte logístico de carga pesada a nivel nacional en el Perú.",
  telephone: "+51959652955",
  email: "gerencia@tagroup.pe",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Av. Nicolás Ayllón Nro. 4751, Lte. 5A, Urb. Fundo Pariachi",
      addressLocality: "Ate",
      addressRegion: "Lima",
      addressCountry: "PE",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Av. Lima N° 503, Semi-Rural Pachacútec",
      addressLocality: "Cerro Colorado",
      addressRegion: "Arequipa",
      addressCountry: "PE",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${titilliumWeb.variable} h-full`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <DevTools />
      </body>
    </html>
  );
}
