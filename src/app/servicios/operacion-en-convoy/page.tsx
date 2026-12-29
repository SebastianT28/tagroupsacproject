import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Operación en Convoy y Gran Minería | TAGROUP S.A.C.",
  description:
    "Abastecimiento programado en convoy escoltado para rutas críticas de minería, energía e industria en el Perú.",
};

export default function OperacionEnConvoyPage() {
  return (
    <SubpageShell
      title="Operación en Convoy y Gran Minería"
      description="Despliegue coordinado en corredores críticos con escolta, hojas de ruta controladas, límites de velocidad por tramo y planes de contingencia."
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
            Operación en Convoy y Gran Minería de TAGROUP S.A.C.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
