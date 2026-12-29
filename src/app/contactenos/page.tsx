import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";
import { COMPANY_INFO, COVERAGE_POLES } from "@/data/tagroup-home";

export const metadata: Metadata = {
  title: "Contáctenos | TAGROUP S.A.C.",
  description:
    "Comunícate con TAGROUP S.A.C. en nuestras sedes propias de Lima y Arequipa para cotizaciones de transporte de combustibles líquidos y carga pesada.",
};

export default function ContactenosPage() {
  const headquarters = COVERAGE_POLES.filter((p) => p.isHeadquarters);

  return (
    <SubpageShell
      title="Contáctenos"
      description="Atención comercial B2B y coordinación operativa directa desde nuestras bases propias en Lima y Arequipa."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {headquarters.map((hq) => (
          <Card key={hq.id}>
            <CardHeader>
              <CardTitle className="text-xl font-bold">
                {hq.name} ({hq.area})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 text-sm text-muted-foreground">
              <p>{hq.address}</p>
              <p className="font-semibold text-foreground">
                Teléfono: {COMPANY_INFO.phoneDisplay}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SubpageShell>
  );
}
