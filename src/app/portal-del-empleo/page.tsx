import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Portal del Empleo | TAGROUP S.A.C.",
  description:
    "Convocatorias abiertas para conductores certificados MATPEL (A3C / A4) y talento operativo en TAGROUP S.A.C.",
};

export default function PortalEmpleoPage() {
  return (
    <SubpageShell
      title="Portal del Empleo"
      description="Intégrate a nuestro equipo de conductores certificados MATPEL y especialistas en transporte y logística en Lima, Arequipa y rutas nacionales."
    >
      <Card id="conductores">
        <CardHeader>
          <CardTitle className="text-xl font-bold">
            Convocatoria de Conductores MATPEL y Talento Operativo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Estructura base habilitada para la recepción de postulaciones de conductores
            con licencia A3C o A4 y personal administrativo.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
