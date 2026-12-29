import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";
import { HODELPE_DATA } from "@/data/tagroup-home";

export const metadata: Metadata = {
  title: "Certificaciones y Homologación | TAGROUP S.A.C.",
  description:
    "Homologación corporativa HODELPE Nivel de Riesgo A (91.00/100), Compliance y Prevención LAFT (100/100) y habilitaciones normativas de TAGROUP S.A.C.",
};

export default function CertificacionesPage() {
  return (
    <SubpageShell
      title="Certificaciones y Homologación"
      description="Respaldo corporativo auditado por Corporación HODELPE S.A.C. a solicitud de Grupo Romero, cumplimiento normativo MATPEL e integridad LAFT."
    >
      <Card id="compliance">
        <CardHeader>
          <CardTitle className="text-xl font-bold">
            Homologación {HODELPE_DATA.issuer} ({HODELPE_DATA.code})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground leading-relaxed">
          <p>
            Calificación oficial de{" "}
            <strong className="font-semibold text-foreground">
              {HODELPE_DATA.totalScore} / 100 (Nivel de Riesgo {HODELPE_DATA.riskLevel})
            </strong>
            , con puntaje perfecto de 100 / 100 en Información General, Compliance y
            Prevención LAFT, vigente hasta el {HODELPE_DATA.expiryDate}.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
