import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Transporte Logístico de Carga Pesada | TAGROUP S.A.C.",
  description:
    "Operación logística de carga pesada en corredores de Costa, Sierra y Selva del Perú con unidades modernas y monitoreo permanente.",
};

export default function CargaPesadaPage() {
  return (
    <SubpageShell
      title="Transporte Logístico de Carga Pesada"
      description="Cobertura nacional en Costa, Sierra y Selva con flota moderna, renovación anual de unidades y supervisión activa en cada tramo."
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">
            Detalle operativo del servicio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Estructura base habilitada para el desarrollo integral de la página de
            Transporte Logístico de Carga Pesada de TAGROUP S.A.C.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
