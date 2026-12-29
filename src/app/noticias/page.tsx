import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubpageShell } from "@/components/home/subpage-shell";

export const metadata: Metadata = {
  title: "Noticias | TAGROUP S.A.C.",
  description:
    "Actualidad operativa, comunicados corporativos, seguridad vial y novedades logísticas de TAGROUP S.A.C.",
};

export default function NoticiasPage() {
  return (
    <SubpageShell
      title="Noticias y Actualidad"
      description="Novedades operativas, hitos de homologación, entrenamientos HAZMAT y comunicados oficiales de TAGROUP S.A.C."
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">
            Sala de prensa y novedades operativas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Estructura base habilitada para las publicaciones corporativas y notas de
            operación nacional de TAGROUP S.A.C.
          </p>
        </CardContent>
      </Card>
    </SubpageShell>
  );
}
