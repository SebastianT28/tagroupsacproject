import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Monitoreo Satelital y Control 24/7 | TAGROUP S.A.C.",
  description:
    "Central propia de monitoreo GPS 24/7 con Tracklog, telefonía satelital y 6 dispositivos de seguridad embarcados en cada unidad.",
};

export default function MonitoreoSatelitalPage() {
  return (
    <SubpageShell
      title="Monitoreo Satelital y Control 24/7"
      description="Seguimiento minuto a minuto con plataforma Tracklog, telefonía satelital, tablet de velocidades, cámaras en cabina y sensores de válvulas y manhole."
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
            Monitoreo Satelital y Control 24/7 de TAGROUP S.A.C.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
