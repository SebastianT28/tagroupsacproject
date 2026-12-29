import type { Metadata } from "next";
import { NosotrosPageClient } from "@/components/nosotros/nosotros-page-client";

export const metadata: Metadata = {
  title: "Nosotros | TAGROUP S.A.C.",
  description:
    "Conoce Nuestro ADN, trayectoria, misión, visión, pilares operativos, valores e integración regional con TAGROUP ORIENTE S.A.C. en el Perú.",
};

export default function NosotrosPage() {
  return <NosotrosPageClient />;
}
