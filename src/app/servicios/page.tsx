import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircleOutlinedIcon } from "@/components/icons";
import { ImageSlot } from "@/components/home/image-slot";
import { SubpageShell } from "@/components/home/subpage-shell";
import { SERVICES } from "@/data/tagroup-home";

export const metadata: Metadata = {
  title: "Servicios | TAGROUP S.A.C.",
  description:
    "Transporte terrestre de combustibles líquidos (MATPEL) y transporte logístico de carga pesada a nivel nacional.",
};

export default function ServiciosPage() {
  return (
    <SubpageShell
      title="Servicios de Transporte Especializado"
      description="Soluciones seguras para combustibles líquidos e hidrocarburos (MATPEL) y carga pesada general con cobertura nacional."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {SERVICES.map((service) => (
          <Card key={service.id} id={service.id} className="overflow-hidden">
            <div className="p-4 pb-0">
              <ImageSlot
                title={service.slotSubject}
                spec="4:3 · 1000×750 px"
                aspectClass="aspect-[16/10]"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
              <CardDescription className="text-sm sm:text-base leading-relaxed">
                {service.summary}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {service.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm">
                  <CheckCircleOutlinedIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-status-verified"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </SubpageShell>
  );
}
