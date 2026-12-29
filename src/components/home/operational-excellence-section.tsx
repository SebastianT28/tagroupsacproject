"use client";

import * as React from "react";
import Image from "next/image";
import {
  BankOutlinedIcon,
  BulbOutlinedIcon,
  SafetyCertificateOutlinedIcon,
  SafetyOutlinedIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";
import { TriMarker } from "./section-decor";

const EXCELLENCE_COLUMNS = [
  {
    id: "seguridad",
    title: "Seguridad",
    Icon: SafetyOutlinedIcon,
    description:
      "Protocolos HSEQ con alcotest Lifeloc, pulseras de control de sueño y entrenamiento HAZMAT niveles 1 al 3 para proteger cada operación.",
  },
  {
    id: "innovacion",
    title: "Innovación",
    Icon: BulbOutlinedIcon,
    description:
      "Central propia de monitoreo satelital GPS Tracklog 24/7, telefonía satelital, cámaras en cabina y sensores en válvulas y manhole.",
  },
  {
    id: "infraestructura",
    title: "Infraestructura",
    Icon: BankOutlinedIcon,
    description:
      "Bases operativas propias en Lima (1,500 m²) y Arequipa (1,200 m²) acondicionadas con parqueo, sala de instrucción y grifo interno.",
  },
  {
    id: "cumplimiento",
    title: "Cumplimiento",
    Icon: SafetyCertificateOutlinedIcon,
    description:
      "Homologados por HODELPE con 91.00 / 100 Nivel de Riesgo A. Cumplimos con OSINERGMIN, MTC, SUTRAN y Ley 29783.",
  },
] as const;

/**
 * Full-bleed photographic Operational Excellence banner replicating transaltisa.pe's
 * visual composition and adapting its 4 pillars to TAGROUP S.A.C.
 */
export function OperationalExcellenceSection() {
  return (
    <section
      id="excelencia"
      aria-label="Excelencia Operacional"
      className="relative w-full bg-surface-dark text-surface-dark-foreground overflow-hidden"
    >
      {/* Full-Width Background Photograph Fading Smoothly into Deep Navy Lower Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 sm:h-96 lg:h-112 overflow-hidden"
      >
        <Image
          src="/images/home/excelencia-operacional-bg.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-[center_24%]"
        />
        {/* Deep corporate navy tint & smooth vertical fade into solid lower stage */}
        <div className="absolute inset-0 bg-surface-dark/55" />
        <div className="absolute inset-x-0 bottom-0 h-40 sm:h-56 bg-gradient-to-t from-surface-dark via-surface-dark/85 to-transparent" />
      </div>

      <div className="tg-container relative z-10 flex sm:min-h-196 lg:min-h-212 flex-col justify-end pt-48 pb-16 sm:pt-80 sm:pb-24 lg:pt-80 lg:pb-24">
        <div className="space-y-12 sm:space-y-16">
          {/* Clean Box-Free Section Heading with Signature Triple Triangle Accents */}
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span
                className="inline-flex items-center gap-2"
                aria-hidden="true"
              >
                <TriMarker className="size-4 sm:size-5 text-accent-energy" />
                <TriMarker className="size-4 sm:size-5 text-accent-energy" />
                <TriMarker className="size-4 sm:size-5 text-accent-energy" />
              </span>
              <h2 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-surface-dark-foreground text-center">
                EXCELENCIA OPERACIONAL
              </h2>
            </div>
          </ScrollReveal>

          {/* 4 Borderless Pillars: Compact Horizontal Rows on Phone, 2x2 on Tablet, 4-Col Connected on Desktop */}
          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-0">
              {EXCELLENCE_COLUMNS.map((col, idx) => {
                const IconComp = col.Icon;
                const isFirst = idx === 0;
                const isLast = idx === EXCELLENCE_COLUMNS.length - 1;

                return (
                  <article
                    key={col.id}
                    className="flex flex-row sm:flex-col items-start sm:items-center text-left sm:text-center gap-4 sm:gap-0"
                  >
                    {/* Icon Row with Continuous Horizontal Connector Lines on Desktop */}
                    <div className="flex sm:w-full items-center justify-center shrink-0 pt-0.5 sm:pt-0">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden lg:block h-px flex-1",
                          isFirst
                            ? "bg-transparent"
                            : "bg-surface-dark-foreground/40"
                        )}
                      />
                      <span className="inline-flex shrink-0 items-center justify-center sm:px-6 text-surface-dark-foreground">
                        <IconComp
                          className="size-12 sm:size-16"
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden lg:block h-px flex-1",
                          isLast
                            ? "bg-transparent"
                            : "bg-surface-dark-foreground/40"
                        )}
                      />
                    </div>

                    {/* Title & Concise Pillar Description */}
                    <div className="sm:mt-5 space-y-1.5 sm:space-y-3 sm:px-4 xl:px-6 max-w-md sm:max-w-sm">
                      <h3 className="text-xl sm:text-2xl font-bold text-surface-dark-foreground">
                        {col.title}
                      </h3>
                      <p className="text-sm sm:text-base text-surface-dark-muted leading-relaxed">
                        {col.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
