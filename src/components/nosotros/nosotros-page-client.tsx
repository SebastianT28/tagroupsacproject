"use client";

import * as React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  AimOutlinedIcon,
  ArrowLeftOutlinedIcon,
  ArrowRightOutlinedIcon,
  BankOutlinedIcon,
  DashboardOutlinedIcon,
  GlobalOutlinedIcon,
  SafetyCertificateOutlinedIcon,
  SafetyOutlinedIcon,
  TeamOutlinedIcon,
} from "@/components/icons";
import {
  CorporateLegalModal,
  type CorporateLegalTab,
} from "@/components/home/corporate-legal-modal";
import { QuoteModal } from "@/components/home/quote-modal";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  DotMatrixAccent,
  SectionTitleRow,
  StackedPhotoDeck,
  TriMarker,
} from "@/components/home/section-decor";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { WhatsappFab } from "@/components/home/whatsapp-fab";
import { COMPANY_INFO } from "@/data/tagroup-home";
import {
  ADN_MILESTONES,
  CORPORATE_PILLARS,
  CORPORATE_VALUES,
  NOSOTROS_DECK_SLIDES,
  NOSOTROS_HERO,
  NOSOTROS_MISSION_VISION,
  NUESTRO_ADN_CONTENT,
  type CorporatePillarItem,
} from "@/data/tagroup-nosotros";

const PILLAR_ICONS: Record<
  CorporatePillarItem["iconKey"],
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  seguridad: SafetyOutlinedIcon,
  volumen: AimOutlinedIcon,
  tecnologia: DashboardOutlinedIcon,
  equipo: TeamOutlinedIcon,
  bases: BankOutlinedIcon,
  cumplimiento: SafetyCertificateOutlinedIcon,
};

function OrbitalRingAccent({
  className,
  dotPosition = "top-left",
}: {
  className?: string;
  dotPosition?: "top-left" | "top-right";
}) {
  return (
    <svg
      width="108"
      height="108"
      viewBox="0 0 108 108"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="54"
        cy="54"
        r="50"
        stroke="var(--accent-energy)"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <circle
        cx={dotPosition === "top-left" ? "18" : "90"}
        cy="18"
        r="5.5"
        fill="var(--accent-energy)"
      />
    </svg>
  );
}

export function NosotrosPageClient() {
  const [quoteOpen, setQuoteOpen] = React.useState(false);
  const [quoteService, setQuoteService] = React.useState("combustibles");
  const [legalOpen, setLegalOpen] = React.useState(false);
  const [legalTab, setLegalTab] =
    React.useState<CorporateLegalTab>("compliance");

  // Horizontal milestones Embla carousel state
  const [milestoneApi, setMilestoneApi] = React.useState<CarouselApi>();
  const [canPrevMilestone, setCanPrevMilestone] = React.useState(false);
  const [canNextMilestone, setCanNextMilestone] = React.useState(true);

  React.useEffect(() => {
    if (!milestoneApi) return;
    const sync = () => {
      setCanPrevMilestone(milestoneApi.canScrollPrev());
      setCanNextMilestone(milestoneApi.canScrollNext());
    };
    sync();
    milestoneApi.on("select", sync);
    milestoneApi.on("reInit", sync);
    return () => {
      milestoneApi.off("select", sync);
      milestoneApi.off("reInit", sync);
    };
  }, [milestoneApi]);

  const openQuoteModal = (service = "combustibles") => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  const openLegalModal = (tab: CorporateLegalTab) => {
    setLegalTab(tab);
    setLegalOpen(true);
  };

  const leftValues = CORPORATE_VALUES.filter((v) => v.column === "left");
  const rightValues = CORPORATE_VALUES.filter((v) => v.column === "right");

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <SiteHeader onOpenQuote={openQuoteModal} transparentAtTop />

      <main className="relative z-10 isolate flex-1">
        {/* =====================================================================
            1. PORTADA PANORÁMICA «NOSOTROS» (Box-Free Full-Bleed + Smart Header)
            ===================================================================== */}
        <section
          aria-label="Portada Nosotros"
          className="relative w-full bg-surface-dark text-surface-dark-foreground"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <Image
              src={NOSOTROS_HERO.imageSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[56%_18%] sm:object-[54%_20%] lg:object-[center_22%]"
            />
            {/* Top scrim for transparent header + portrait bottom-up / desktop directional scrim */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-surface-dark/90 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/60 via-45% to-surface-dark/30 lg:bg-gradient-to-r lg:from-surface-dark/90 lg:via-surface-dark/65 lg:to-surface-dark/45" />
          </div>

          <div className="tg-container relative z-10 flex min-h-112 sm:min-h-124 lg:min-h-136 items-end lg:items-center pt-32 pb-12 sm:pt-32 sm:pb-16 lg:pt-24 lg:pb-12">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-surface-dark-foreground leading-none">
                {NOSOTROS_HERO.title}
              </h1>
              <p className="text-base sm:text-xl text-surface-dark-muted leading-relaxed max-w-2xl">
                {NOSOTROS_HERO.subtitle}
              </p>
            </div>
          </div>

          {/* Architectural 5x4 Dot Matrix bridging Hero into Nuestro ADN (matching reference) */}
          <div className="tg-container relative">
            <DotMatrixAccent className="absolute -bottom-8 left-4 sm:left-10 z-20" />
          </div>
        </section>

        {/* =====================================================================
            2. NUESTRO ADN +++ (TAGROUP S.A.C. + TAGROUP ORIENTE S.A.C. + Mazo 3D)
            ===================================================================== */}
        <section
          id="nuestro-adn"
          className="scroll-mt-24 bg-background pt-24 pb-12 sm:pt-24 sm:pb-16 overflow-x-clip"
        >
          <div className="tg-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
              <ScrollReveal className="lg:col-span-6 space-y-8">
                <SectionTitleRow title="Nuestro ADN" />

                {/* Corporate Brand & Legal Verification Lockup */}
                <div className="flex flex-wrap items-center gap-4">
                  <Image
                    src="/images/brand/logo-tagroup-navbar-512.webp"
                    alt="Logotipo oficial TAGROUP S.A.C."
                    width={68}
                    height={63}
                    loading="eager"
                    className="h-14 w-auto object-contain"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xl font-bold text-foreground">
                        {COMPANY_INFO.name}
                      </p>
                      <Badge
                        variant="success-light"
                        className="font-semibold text-xs px-3 py-0.5"
                      >
                        RNP Habilitado
                      </Badge>
                    </div>
                    <p className="text-sm tabular-nums text-muted-foreground">
                      RUC {COMPANY_INFO.ruc} · Fundada el{" "}
                      {COMPANY_INFO.foundedLabel}
                    </p>
                  </div>
                </div>

                {/* Distilled Corporate Identity Copy */}
                <div className="space-y-4 text-base xl:text-lg text-muted-foreground leading-relaxed">
                  <p>{NUESTRO_ADN_CONTENT.leadParagraph}</p>
                  <p>{NUESTRO_ADN_CONTENT.secondParagraph}</p>
                </div>

                {/* Exclusive Nosotros Mention: TAGROUP ORIENTE S.A.C. */}
                <div className="rounded-2xl border border-border bg-muted/65 p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-start gap-2 text-base leading-6 font-bold text-foreground">
                      <TriMarker className="my-1.5 size-3 text-accent-energy" />
                      <span>{NUESTRO_ADN_CONTENT.orienteGroup.name}</span>
                    </p>
                    <span className="text-xs font-semibold tabular-nums text-accent-energy">
                      RUC {NUESTRO_ADN_CONTENT.orienteGroup.ruc} ·{" "}
                      {NUESTRO_ADN_CONTENT.orienteGroup.location}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {NUESTRO_ADN_CONTENT.orienteGroup.description}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.12} className="lg:col-span-6">
                <StackedPhotoDeck
                  slides={NOSOTROS_DECK_SLIDES}
                  ariaLabel="Galería apilada de equipo, bases propias y operación en oriente de TAGROUP S.A.C."
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. HITOS DE EVOLUCIÓN («▶ Período») + BANDA AZUL PETRÓLEO (OPCIÓN A)
               CON CISTERNA INOXIDABLE RECORTADA SOBRESALIENDO AL FONDO BLANCO
            ===================================================================== */}
        <section
          id="trayectoria"
          aria-label="Hitos y respaldo operativo"
          className="bg-background pt-4 sm:pt-8"
        >
          {/* 3A. Horizontal Milestone Carousel (1 on Phone, 2 on Tablet/Desktop) */}
          <div className="tg-container pb-8 sm:pb-12 space-y-6">
            <ScrollReveal>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-muted-foreground">
                  Evolución institucional verificada
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Ver hitos anteriores"
                    disabled={!canPrevMilestone}
                    onClick={() => milestoneApi?.scrollPrev()}
                    className="size-11 rounded-full text-foreground hover:border-primary hover:text-accent-energy tg-pressable"
                  >
                    <ArrowLeftOutlinedIcon
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Ver siguientes hitos"
                    disabled={!canNextMilestone}
                    onClick={() => milestoneApi?.scrollNext()}
                    className="size-11 rounded-full text-foreground hover:border-primary hover:text-accent-energy tg-pressable"
                  >
                    <ArrowRightOutlinedIcon
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <Carousel
                setApi={setMilestoneApi}
                opts={{
                  align: "start",
                  duration: 24,
                }}
                aria-label="Línea de tiempo de TAGROUP S.A.C."
                className="w-full"
              >
                <CarouselContent className="-ml-6 xl:-ml-12">
                  {ADN_MILESTONES.map((milestone) => (
                    <CarouselItem
                      key={milestone.id}
                      className="pl-6 xl:pl-12 basis-[88%] sm:basis-1/2"
                    >
                      <article className="h-full space-y-2 pr-2">
                        <div className="flex items-start gap-2">
                          <TriMarker className="my-2.5 size-3.5 text-accent-energy" />
                          <h3 className="text-2xl sm:text-3xl leading-8 sm:leading-9 font-bold tabular-nums text-accent-energy">
                            {milestone.period}
                          </h3>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-foreground leading-snug">
                          {milestone.title}
                        </p>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                          {milestone.description}
                        </p>
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </ScrollReveal>
          </div>

          {/* 3B. Option A Deep Corporate Navy Band with Overlapping Cutout Stainless-Steel Tanker */}
          <div className="relative w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col"
            >
              <div className="h-20 sm:h-32 lg:h-44 bg-background" />
              <div className="flex-1 bg-surface-dark border-t-2 border-primary" />
            </div>

            <div className="tg-container relative z-10 pb-12 sm:pb-16">
              <ScrollReveal>
                <div className="mx-auto max-w-4xl">
                  <Image
                    src="/images/nosotros/nosotros-cisterna-cutout-hd.webp"
                    alt="Tractocamión cisterna de acero inoxidable de TAGROUP S.A.C. para transporte de combustibles líquidos"
                    width={1228}
                    height={586}
                    loading="eager"
                    sizes="(min-width: 1024px) 896px, 94vw"
                    className="w-full h-auto object-contain select-none"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08}>
                <p className="mx-auto mt-4 sm:mt-6 max-w-3xl text-center text-base sm:text-xl xl:text-2xl font-medium text-surface-dark-foreground leading-relaxed tabular-nums">
                  Operación homologada con{" "}
                  <strong className="font-bold text-primary">
                    Nivel de Riesgo A (91.00 / 100)
                  </strong>{" "}
                  y{" "}
                  <strong className="font-bold text-surface-dark-foreground">
                    2,700 m²
                  </strong>{" "}
                  de bases propias. Monitoreo satelital{" "}
                  <strong className="font-bold text-primary">24/7</strong> en los
                  9 corredores estratégicos del Perú.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. MISIÓN (Tarjeta Blanca) y VISIÓN (Tarjeta Azul Petróleo)
            ===================================================================== */}
        <section
          id="mision-vision"
          aria-label="Misión y Visión"
          className="scroll-mt-24 bg-background py-16 sm:py-24 overflow-x-clip"
        >
          <div className="tg-container">
            <div className="relative mx-auto max-w-5xl">
              {/* Signature Orbital Accents from Reference */}
              <OrbitalRingAccent
                dotPosition="top-left"
                className="pointer-events-none hidden md:block absolute -top-8 -left-10 z-0"
              />
              <OrbitalRingAccent
                dotPosition="top-right"
                className="pointer-events-none hidden md:block absolute -bottom-8 -right-10 z-0"
              />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12 items-stretch">
                {/* MISIÓN — Clean Elevated White Surface */}
                <ScrollReveal>
                  <article className="h-full rounded-3xl border border-border bg-card p-8 sm:p-12 flex flex-col items-center text-center space-y-6">
                    <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-energy">
                      <AimOutlinedIcon className="size-9" aria-hidden="true" />
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      MISIÓN
                    </h2>
                    <p className="text-base xl:text-lg text-muted-foreground leading-relaxed max-w-md">
                      {NOSOTROS_MISSION_VISION.mission}
                    </p>
                  </article>
                </ScrollReveal>

                {/* VISIÓN — Deep Corporate Petroleum Navy Anchor Surface */}
                <ScrollReveal delay={0.1}>
                  <article className="h-full rounded-3xl border border-surface-dark-border bg-surface-dark text-surface-dark-foreground p-8 sm:p-12 flex flex-col items-center text-center space-y-6">
                    <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-surface-dark-elevated text-primary">
                      <GlobalOutlinedIcon
                        className="size-9"
                        aria-hidden="true"
                      />
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-surface-dark-foreground">
                      VISIÓN
                    </h2>
                    <p className="text-base xl:text-lg text-surface-dark-muted leading-relaxed max-w-md">
                      {NOSOTROS_MISSION_VISION.vision}
                    </p>
                  </article>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. NUESTROS PILARES +++ (Grilla 3x2 sobre Superficie Piedra Suave)
            ===================================================================== */}
        <section
          id="pilares"
          className="scroll-mt-24 bg-muted py-16 sm:py-24 border-y border-border/60"
        >
          <div className="tg-container space-y-12 sm:space-y-16">
            <ScrollReveal>
              <SectionTitleRow
                title="Nuestros pilares"
                subtitle="Fundamentos operativos que respaldan cada despacho en Costa, Sierra y Selva."
                centered
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
              {CORPORATE_PILLARS.map((pillar, idx) => {
                const IconComp = PILLAR_ICONS[pillar.iconKey];
                return (
                  <ScrollReveal key={pillar.id} delay={(idx % 3) * 0.06}>
                    <article className="flex items-start gap-4">
                      <span className="inline-flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <IconComp
                          className="size-7 sm:size-8"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-foreground leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. NUESTROS VALORES +++ (Cierre Directo — Acordeón en 2 Columnas)
            ===================================================================== */}
        <section
          id="valores"
          className="scroll-mt-24 relative bg-background pt-16 pb-24 sm:pt-24 sm:pb-24"
        >
          <div className="tg-container space-y-12 sm:space-y-16">
            <ScrollReveal>
              <SectionTitleRow
                title="Nuestros valores"
                subtitle="Principios que guían la conducta de nuestro equipo en cada operación y frente a cada cliente."
                centered
              />
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-16 gap-y-2 items-start">
                <div className="divide-y divide-border border-b border-border">
                  {leftValues.map((val) => (
                    <article key={val.id} className="py-6 space-y-2">
                      <h3 className="flex items-start gap-3 text-lg sm:text-xl leading-7 font-bold text-foreground">
                        <TriMarker className="my-2 size-3 text-accent-energy" />
                        <span>{val.title}</span>
                      </h3>
                      <p className="pl-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {val.description}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="divide-y divide-border border-b border-border">
                  {rightValues.map((val) => (
                    <article key={val.id} className="py-6 space-y-2">
                      <h3 className="flex items-start gap-3 text-lg sm:text-xl leading-7 font-bold text-foreground">
                        <TriMarker className="my-2 size-3 text-accent-energy" />
                        <span>{val.title}</span>
                      </h3>
                      <p className="pl-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {val.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Closing 5x4 Dot Matrix into Dark Corporate Footer (matching reference slice 5) */}
          <div className="tg-container relative">
            <DotMatrixAccent className="absolute -bottom-8 right-4 sm:right-10 z-20" />
          </div>
        </section>
      </main>

      <SiteFooter onOpenQuote={openQuoteModal} onOpenLegal={openLegalModal} />

      <WhatsappFab />

      <QuoteModal
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        defaultService={quoteService}
      />

      <CorporateLegalModal
        open={legalOpen}
        onOpenChange={setLegalOpen}
        activeTab={legalTab}
        onTabChange={setLegalTab}
      />
    </div>
  );
}
