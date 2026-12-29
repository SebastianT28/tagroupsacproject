import type { Metadata } from "next";
import { PeruCoverageMap } from "@/components/home/peru-coverage-map";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Cobertura Nacional y Sedes | TAGROUP S.A.C.",
  description:
    "Sedes propias en Lima (Ate, 1,500 m²) y Arequipa (Cerro Colorado, 1,200 m²) con operación en 9 polos estratégicos del Perú.",
};

export default function CoberturaPage() {
  return (
    <SubpageShell
      title="Cobertura Nacional y Sedes Operativas"
      description="Bases operativas propias en Lima y Arequipa conectando corredores clave de Costa, Sierra y Selva."
    >
      <PeruCoverageMap />
    </SubpageShell>
  );
}
