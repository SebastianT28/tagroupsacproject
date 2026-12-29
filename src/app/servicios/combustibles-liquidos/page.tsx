import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Transporte de Combustibles Líquidos | TAGROUP S.A.C.",
  description:
    "Transporte terrestre especializado de hidrocarburos líquidos (MATPEL) con entrega puntual, sensores de apertura y volumen exacto en todo el Perú.",
};

export default function CombustiblesLiquidosPage() {
  return (
    <SubpageShell
      title="Transporte de Combustibles Líquidos"
      description="Operación especializada MATPEL de gasolinas, diésel, biodiésel y nafta con sensores en válvulas y manhole, precinto hermético y control satelital 24/7."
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
            Transporte de Combustibles Líquidos de TAGROUP S.A.C.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
