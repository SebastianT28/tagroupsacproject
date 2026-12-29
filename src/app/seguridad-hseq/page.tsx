import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";
import { HODELPE_DATA, SAFETY_DEVICES, TRAINING_MODULES } from "@/data/tagroup-home";

export const metadata: Metadata = {
  title: "Seguridad HSEQ y Homologaciones | TAGROUP S.A.C.",
  description:
    "Centro de monitoreo 24/7, homologación HODELPE Riesgo A (91/100), dispositivos de seguridad en cisternas y capacitaciones HAZMAT.",
};

export default function SeguridadHseqPage() {
  return (
    <SubpageShell
      title="Seguridad HSEQ y Homologaciones"
      description="Controles preventivos en ruta, monitoreo satelital 24/7 con Tracklog y homologación corporativa HODELPE vigente hasta noviembre de 2027."
    >
      <div className="space-y-8">
        <Card id="homologacion">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-xl font-bold">
                Homologación {HODELPE_DATA.issuer} ({HODELPE_DATA.code})
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Evaluado a solicitud de {HODELPE_DATA.clientRequest} · Vigencia{" "}
                {HODELPE_DATA.issueDate} al {HODELPE_DATA.expiryDate}
              </p>
            </div>
            <Badge variant="success-light" size="lg">
              {HODELPE_DATA.status} · {HODELPE_DATA.totalScore}/100 · Riesgo{" "}
              {HODELPE_DATA.riskLevel}
            </Badge>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HODELPE_DATA.metrics.map((m) => (
              <div key={m.area} className="rounded-lg bg-muted p-4 space-y-1">
                <p className="text-2xl font-bold tabular-nums text-foreground">
                  {m.score}/100
                </p>
                <p className="text-xs text-muted-foreground">{m.area}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAFETY_DEVICES.map((device) => (
            <Card key={device.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold">{device.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{device.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold">
              Plan de Capacitación Anual (Conductores)
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {TRAINING_MODULES.map((mod) => (
              <Badge key={mod} variant="default" size="lg">
                {mod}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </SubpageShell>
  );
}
