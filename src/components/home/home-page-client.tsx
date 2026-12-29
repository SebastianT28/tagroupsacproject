"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  ArrowLeftOutlinedIcon,
  ArrowRightOutlinedIcon,
  CaretRightOutlinedIcon,
  PauseOutlinedIcon,
  WhatsAppOutlinedIcon,
} from "@/components/icons";
import {
  CLIENTS,
  COMPANY_INFO,
  HERO_SLIDES,
  HISTORY_DECK_SLIDES,
  HISTORY_METRICS,
  OPERATIONAL_HIGHLIGHT_CARDS,
  type HeroSlide,
} from "@/data/tagroup-home";
import { cn } from "@/lib/utils";
import { CertificationsCarousel } from "./certifications-carousel";
import {
  CorporateLegalModal,
  type CorporateLegalTab,
} from "./corporate-legal-modal";
import { OperationalExcellenceSection } from "./operational-excellence-section";
import { PeruCoverageMap } from "./peru-coverage-map";
import { QuoteModal } from "./quote-modal";
import { ScrollReveal } from "./scroll-reveal";
import {
  DotMatrixAccent,
  SectionTitleRow,
  StackedPhotoDeck,
} from "./section-decor";
import { ServicesVerticalPanels } from "./services-vertical-panels";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { WhatsappFab } from "./whatsapp-fab";

const HERO_AUTOPLAY_MS = 6500;

type HistoryTabKey = "historia" | "mision" | "vision";

const HISTORY_TABS: readonly { key: HistoryTabKey; label: string }[] = [
  { key: "historia", label: "HISTORIA" },
  { key: "mision", label: "MISIÓN" },
  { key: "vision", label: "VISIÓN" },
];

function HeroPrimaryAction({
  slide,
  onOpenQuote,
}: {
  slide: HeroSlide;
  onOpenQuote: () => void;
}) {
  if (slide.ctaAction === "quote") {
    return (
      <Button
        type="button"
        size="lg"
        onClick={onOpenQuote}
        className="h-12 rounded-full px-6 font-semibold border-transparent tg-pressable"
      >
        <span>{slide.ctaLabel}</span>
        <ArrowRightOutlinedIcon className="ml-2 size-4" aria-hidden="true" />
      </Button>
    );
  }
  return (
    <Button
      size="lg"
      asChild
      className="h-12 rounded-full px-6 font-semibold border-transparent tg-pressable"
    >
      <Link href={slide.ctaHref ?? "/nosotros"}>
        <span>{slide.ctaLabel}</span>
        <ArrowRightOutlinedIcon className="ml-2 size-4" aria-hidden="true" />
      </Link>
    </Button>
  );
}

function PreFooterCtaActions({
  onOpenQuote,
}: {
  onOpenQuote: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 shrink-0">
      <Button
        type="button"
        size="lg"
        onClick={onOpenQuote}
        className="h-12 rounded-full px-6 font-semibold border-transparent tg-pressable"
      >
        <span>Solicitar Cotización</span>
        <ArrowRightOutlinedIcon className="ml-2 size-4" aria-hidden="true" />
      </Button>

      <Button
        variant="outline"
        size="lg"
        asChild
        className="h-12 rounded-full px-6 bg-transparent text-surface-dark-foreground border-surface-dark-border hover:bg-surface-dark-elevated hover:text-surface-dark-foreground tg-pressable"
      >
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppOutlinedIcon className="mr-2 size-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </Button>
    </div>
  );
}

export function HomePageClient() {
  const prefersReducedMotion = useReducedMotion();

  const [quoteOpen, setQuoteOpen] = React.useState(false);
  const [quoteService, setQuoteService] = React.useState<string>("combustibles");
  const [quoteRoute, setQuoteRoute] = React.useState<string>("");

  const [legalOpen, setLegalOpen] = React.useState(false);
  const [legalTab, setLegalTab] = React.useState<CorporateLegalTab>("compliance");

  // 1. Hero Full-Bleed Carousel + Smart 6500ms Auto-Rotation state
  const [heroIdx, setHeroIdx] = React.useState(0);
  const [heroPaused, setHeroPaused] = React.useState(false);
  const [heroHovered, setHeroHovered] = React.useState(false);
  const [heroFocused, setHeroFocused] = React.useState(false);
  const [tabHidden, setTabHidden] = React.useState(false);
  const heroTouchX = React.useRef<number | null>(null);
  const heroProgressRef = React.useRef<HTMLSpanElement | null>(null);
  const heroRemainingMsRef = React.useRef<number>(HERO_AUTOPLAY_MS);

  const activeHero = HERO_SLIDES[heroIdx];

  // 5. Nuestra Historia vertical tabs + scroll-triggered NumberFlow count-up
  const [historyTab, setHistoryTab] = React.useState<HistoryTabKey>("historia");
  const historyMetricsRef = React.useRef<HTMLDivElement | null>(null);
  const historyMetricsInView = useInView(historyMetricsRef, {
    once: true,
    amount: 0.35,
  });

  // 8. Responsive Editorial Operational Cards Carousel (1 on mobile, 2 on tablet, 3 on desktop)
  const [opsApi, setOpsApi] = React.useState<CarouselApi>();
  const [opsSnapIndex, setOpsSnapIndex] = React.useState(0);
  const [opsSnapCount, setOpsSnapCount] = React.useState(2);
  const [opsCanPrev, setOpsCanPrev] = React.useState(false);
  const [opsCanNext, setOpsCanNext] = React.useState(true);

  React.useEffect(() => {
    if (!opsApi) return;
    const syncOps = () => {
      setOpsSnapCount(opsApi.scrollSnapList().length);
      setOpsSnapIndex(opsApi.selectedScrollSnap());
      setOpsCanPrev(opsApi.canScrollPrev());
      setOpsCanNext(opsApi.canScrollNext());
    };
    syncOps();
    opsApi.on("select", syncOps);
    opsApi.on("reInit", syncOps);
    return () => {
      opsApi.off("select", syncOps);
      opsApi.off("reInit", syncOps);
    };
  }, [opsApi]);

  React.useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Reset countdown whenever the active Hero slide changes
  React.useEffect(() => {
    heroRemainingMsRef.current = HERO_AUTOPLAY_MS;
    if (heroProgressRef.current) {
      heroProgressRef.current.style.transform = prefersReducedMotion
        ? "scaleX(1)"
        : "scaleX(0)";
    }
  }, [heroIdx, prefersReducedMotion]);

  const isHeroAutoPaused = Boolean(
    heroPaused ||
      heroHovered ||
      heroFocused ||
      quoteOpen ||
      legalOpen ||
      tabHidden ||
      prefersReducedMotion
  );

  React.useEffect(() => {
    if (isHeroAutoPaused) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(120, Math.max(0, now - lastTs));
      lastTs = now;
      heroRemainingMsRef.current = Math.max(0, heroRemainingMsRef.current - dt);

      if (heroProgressRef.current) {
        const ratio = 1 - heroRemainingMsRef.current / HERO_AUTOPLAY_MS;
        heroProgressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (heroRemainingMsRef.current <= 0) {
        heroRemainingMsRef.current = HERO_AUTOPLAY_MS;
        setHeroIdx((curr) => (curr + 1) % HERO_SLIDES.length);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isHeroAutoPaused]);

  const openQuoteModal = (service = "combustibles", route = "") => {
    setQuoteService(service);
    setQuoteRoute(route);
    setQuoteOpen(true);
  };

  const openLegalModal = (tab: CorporateLegalTab) => {
    setLegalTab(tab);
    setLegalOpen(true);
  };

  const goHero = (nextIndex: number) => {
    setHeroIdx(
      ((nextIndex % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const prevHero = () => goHero(heroIdx - 1);
  const nextHero = () => goHero(heroIdx + 1);

  const historyTextMap: Record<HistoryTabKey, string> = {
    historia: COMPANY_INFO.history,
    mision: COMPANY_INFO.mission,
    vision: COMPANY_INFO.vision,
  };

  const handleHeroKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevHero();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextHero();
    }
  };

  return (
    <>
      <SiteHeader onOpenQuote={openQuoteModal} transparentAtTop />

      <main className="relative z-10 isolate flex-1">
        {/* =====================================================================
            1. HERO 100dvh CINEMATIC FULL-SCREEN STAGE + KEN BURNS & TIMELINE
            ===================================================================== */}
        <section
          aria-label="Banner principal"
          aria-roledescription="carrusel"
          onKeyDown={handleHeroKeyDown}
          onMouseEnter={() => setHeroHovered(true)}
          onMouseLeave={() => setHeroHovered(false)}
          onFocusCapture={() => setHeroFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setHeroFocused(false);
            }
          }}
          onTouchStart={(e) => {
            heroTouchX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (heroTouchX.current === null) return;
            const delta =
              (e.changedTouches[0]?.clientX ?? heroTouchX.current) -
              heroTouchX.current;
            heroTouchX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta < 0) nextHero();
              else prevHero();
            }
          }}
          className="relative w-full min-h-dvh flex flex-col justify-between bg-surface-dark text-surface-dark-foreground overflow-hidden"
        >
          {/* 100% Full-Screen Panoramic Stage with Ken Burns Zoom & Crossfade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={`hero-bleed-${activeHero.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.85,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 6.8,
                    ease: "easeOut",
                  }}
                  className="relative size-full"
                >
                  <Image
                    src={activeHero.imageSrc}
                    alt=""
                    fill
                    priority={heroIdx === 0}
                    loading={heroIdx === 0 ? undefined : "eager"}
                    sizes="100vw"
                    className="object-cover object-[70%_center] sm:object-[66%_center] lg:object-center"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Top, Portrait Vertical, and Desktop Directional Readability Scrims */}
            <div className="absolute inset-x-0 top-0 h-32 sm:h-36 bg-gradient-to-b from-surface-dark/90 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/55 to-surface-dark/35 lg:bg-gradient-to-r lg:from-surface-dark/90 lg:via-surface-dark/55 lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-surface-dark/95 to-transparent" />
          </div>

          {/* Center Choreographed Monumental Stage */}
          <div className="tg-container relative z-10 flex-1 flex items-center pt-24 pb-8 sm:pt-32 sm:pb-10">
            <div key={activeHero.id} className="max-w-4xl space-y-6">
              <motion.h1
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-none [text-wrap:balance]"
              >
                <span className="block text-surface-dark-foreground">
                  {activeHero.headlineLead}
                </span>
                <span className="block text-primary mt-2">
                  {activeHero.headlineAccent}
                </span>
              </motion.h1>

              <motion.p
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  delay: prefersReducedMotion ? 0 : 0.06,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="text-lg sm:text-2xl font-normal text-surface-dark-muted leading-snug max-w-2xl"
              >
                {activeHero.subtitle}
              </motion.p>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <HeroPrimaryAction
                  slide={activeHero}
                  onOpenQuote={() => openQuoteModal("combustibles")}
                />

                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="h-12 rounded-full px-6 bg-surface-dark/55 text-surface-dark-foreground border-surface-dark-border hover:bg-surface-dark-elevated hover:text-surface-dark-foreground tg-pressable"
                >
                  <Link href="/nosotros">Conócenos</Link>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Minimalist Architectural Bottom Progress Timeline (01 — 02 — 03) */}
          <div className="tg-container relative z-10 pb-8 sm:pb-10">
            <div className="flex items-center justify-between gap-3 sm:gap-6 border-t border-surface-dark-border/60 pt-4 pr-16 sm:pr-0">
              <div className="grid grid-cols-3 gap-3 sm:gap-8 flex-1 max-w-2xl">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === heroIdx;
                  return (
                    <Button
                      key={s.id}
                      type="button"
                      variant="ghost"
                      aria-label={`Ir al banner ${idx + 1}: ${s.timelineLabel}`}
                      aria-pressed={active}
                      onClick={() => goHero(idx)}
                      className="h-auto min-h-11 w-full flex-col items-start justify-center gap-2 px-0 py-1 text-left hover:bg-transparent"
                    >
                      <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                        <span
                          className={cn(
                            "tabular-nums transition-colors",
                            active ? "text-primary" : "text-surface-dark-muted"
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={cn(
                            "hidden sm:inline truncate transition-colors",
                            active
                              ? "text-surface-dark-foreground"
                              : "text-surface-dark-muted"
                          )}
                        >
                          {s.timelineLabel}
                        </span>
                      </span>

                      <span className="block h-0.5 w-full rounded-full bg-surface-dark-border overflow-hidden">
                        {active && (
                          <span
                            ref={heroProgressRef}
                            className="block size-full origin-left rounded-full bg-primary"
                          />
                        )}
                      </span>
                    </Button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={
                    heroPaused
                      ? "Reanudar rotación automática de portada"
                      : "Pausar rotación automática de portada"
                  }
                  aria-pressed={heroPaused}
                  onClick={() => setHeroPaused((p) => !p)}
                  className="size-11 rounded-full text-surface-dark-muted hover:bg-surface-dark-elevated hover:text-primary tg-pressable"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {heroPaused ? (
                      <motion.span
                        key="play"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center justify-center"
                      >
                        <CaretRightOutlinedIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="pause"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center justify-center"
                      >
                        <PauseOutlinedIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={prevHero}
                  aria-label="Banner anterior"
                  className="hidden sm:inline-flex size-11 rounded-full bg-surface-dark/55 text-surface-dark-foreground border-surface-dark-border hover:bg-surface-dark-elevated hover:border-primary hover:text-primary tg-pressable"
                >
                  <ArrowLeftOutlinedIcon className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={nextHero}
                  aria-label="Banner siguiente"
                  className="hidden sm:inline-flex size-11 rounded-full bg-surface-dark/55 text-surface-dark-foreground border-surface-dark-border hover:bg-surface-dark-elevated hover:border-primary hover:text-primary tg-pressable"
                >
                  <ArrowRightOutlinedIcon className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            2. NUESTROS SERVICIOS (Full-Width 100vw Expanding Vertical Panels)
            ===================================================================== */}
        <section
          id="servicios"
          className="scroll-mt-24 bg-background pt-20 pb-16 sm:pt-24 lg:pb-0"
        >
          <div className="tg-container pb-10">
            <ScrollReveal>
              <SectionTitleRow
                title="Nuestros servicios"
                subtitle="Soluciones especializadas de transporte terrestre y control satelital a nivel nacional."
                moreHref="/servicios"
                moreLabel="Más info"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08} className="w-full">
            <ServicesVerticalPanels />
          </ScrollReveal>
        </section>

        {/* =====================================================================
            3. SEDES TAGROUP (Enlarged Frameless Vertical White 3D Map)
            ===================================================================== */}
        <section
          id="cobertura"
          className="scroll-mt-24 bg-background py-16 sm:py-24"
        >
          <div className="tg-container space-y-12">
            <ScrollReveal>
              <SectionTitleRow
                title="Sedes TAGROUP"
                subtitle="9 polos conectados en tiempo real desde nuestras bases propias en Lima y Arequipa."
                centered
              />
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <PeruCoverageMap />
            </ScrollReveal>
          </div>
        </section>

        {/* =====================================================================
            4. >>> EXCELENCIA OPERACIONAL (3 Live Full-Scale Recommended Models)
            ===================================================================== */}
        <OperationalExcellenceSection />

        {/* =====================================================================
            5. NUESTRA HISTORIA (Wide Canvas Tabs + Enlarged Metrics & 3D Deck)
            ===================================================================== */}
        <section className="bg-background py-20 sm:py-24 overflow-x-clip">
          <div className="tg-container space-y-12 sm:space-y-14">
            <ScrollReveal>
              <SectionTitleRow
                title="Nuestra historia"
                moreHref="/nosotros"
                moreLabel="Más info"
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
              <ScrollReveal className="lg:col-span-6 space-y-8">
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/brand/logo-tagroup-navbar-512.webp"
                    alt="Logotipo TAGROUP S.A.C."
                    width={68}
                    height={63}
                    loading="eager"
                    className="h-14 w-auto object-contain"
                  />
                  <div>
                    <p className="text-xl font-bold text-foreground">
                      {COMPANY_INFO.name}
                    </p>
                    <p className="text-sm tabular-nums text-muted-foreground">
                      RUC {COMPANY_INFO.ruc}, desde el {COMPANY_INFO.foundedLabel}
                    </p>
                  </div>
                </div>

                <Tabs
                  value={historyTab}
                  onValueChange={(val) => setHistoryTab(val as HistoryTabKey)}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
                >
                  <TabsList
                    aria-label="Identidad corporativa"
                    className="sm:col-span-3 flex sm:flex-col h-auto w-full bg-transparent p-0 gap-2 justify-start items-stretch"
                  >
                    {HISTORY_TABS.map((tab) => (
                      <TabsTrigger
                        key={tab.key}
                        value={tab.key}
                        className="sm:-mx-3 min-h-11 justify-start rounded-lg px-4 font-bold text-sm text-muted-foreground hover:text-foreground data-active:text-foreground"
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {HISTORY_TABS.map((tab) => (
                    <TabsContent
                      key={tab.key}
                      value={tab.key}
                      className="sm:col-span-9 mt-0 min-h-30 tg-panel-enter"
                    >
                      <p className="text-base xl:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                        {historyTextMap[tab.key]}
                      </p>
                    </TabsContent>
                  ))}
                </Tabs>

                <div ref={historyMetricsRef} className="space-y-2 pt-2">
                  {HISTORY_METRICS.map((row) => (
                    <div
                      key={row.label}
                      className={cn(
                        "-mx-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-baseline xl:justify-between sm:gap-4 rounded-lg border-b px-3 py-4 transition-colors hover:bg-muted/70",
                        row.highlighted ? "border-accent-energy" : "border-border"
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm sm:text-base xl:text-lg font-semibold",
                          row.highlighted ? "text-accent-energy" : "text-foreground"
                        )}
                      >
                        {row.label}
                      </span>
                      <span
                        className={cn(
                          "text-2xl sm:text-3xl xl:text-4xl font-bold tabular-nums shrink-0",
                          row.highlighted ? "text-accent-energy" : "text-foreground"
                        )}
                      >
                        <NumberFlow
                          value={
                            historyMetricsInView || prefersReducedMotion
                              ? row.numericValue
                              : 0
                          }
                          locales="en-US"
                          format={{
                            minimumFractionDigits: row.decimals,
                            maximumFractionDigits: row.decimals,
                          }}
                          suffix={row.suffix}
                          willChange
                        />
                      </span>
                    </div>
                  ))}
                  <p className="pt-2 text-xs text-muted-foreground">
                    *Número total de unidades en flota por confirmar.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.14} className="lg:col-span-6">
                <StackedPhotoDeck
                  slides={HISTORY_DECK_SLIDES}
                  ariaLabel="Galería apilada de equipo e infraestructura de TAGROUP S.A.C."
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. CERTIFICACIONES (Official Logos Auto-Advancing Carousel)
            ===================================================================== */}
        <CertificationsCarousel />

        {/* =====================================================================
            7. TALENTO Y PORTAL DEL EMPLEO (100% Full-Width Fixed Panoramic Banner)
            ===================================================================== */}
        <section
          id="talento"
          aria-label="Convocatoria y Portal del Empleo"
          className="relative w-full bg-surface-dark text-surface-dark-foreground overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <Image
              src="/images/home/route-convocatoria-conductor.webp"
              alt=""
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover object-[62%_12%] sm:object-[62%_16%] lg:object-[center_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/80 via-42% to-transparent lg:bg-gradient-to-r lg:from-surface-dark/90 lg:via-surface-dark/55 lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-dark/95 to-transparent" />
          </div>

          <div className="tg-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end lg:items-center min-h-156 sm:min-h-176 lg:min-h-196 xl:min-h-212 pt-64 pb-14 sm:pt-80 sm:pb-16 lg:py-32">
              <ScrollReveal className="lg:col-span-5">
                <div className="space-y-5 sm:space-y-6 max-w-xl">
                  <h2 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-surface-dark-foreground leading-none">
                    ÚNETE A NUESTRO EQUIPO
                  </h2>
                  <p className="text-base sm:text-xl text-surface-dark-muted leading-relaxed">
                    Convocatoria permanente para conductores profesionales de
                    combustibles líquidos y carga pesada a nivel nacional.
                  </p>
                  <div className="pt-1 sm:pt-2">
                    <Button
                      size="lg"
                      asChild
                      className="h-12 rounded-full px-8 font-semibold tg-pressable"
                    >
                      <Link href="/portal-del-empleo">
                        <span>Portal del Empleo</span>
                        <ArrowRightOutlinedIcon
                          className="ml-2 size-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* =====================================================================
            8. OPERACIONES Y SEGURIDAD (Responsive Touch Carousel: 1 / 2 / 3 Cards)
               + CLIENTES EN MOSAICO EJECUTIVO AMPLIO 3x2
            ===================================================================== */}
        <section className="bg-background py-20 sm:py-24">
          <div className="tg-container space-y-20 sm:space-y-24">
            {/* Responsive Embla Editorial Cards Carousel */}
            <div className="space-y-8 sm:space-y-10">
              <ScrollReveal>
                <SectionTitleRow
                  title="Operaciones y seguridad"
                  subtitle="Tecnología embarcada, prevención activa e infraestructura propia."
                  moreHref="/seguridad-hseq"
                  moreLabel="Más info"
                  rightSlot={
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Ver controles anteriores"
                        disabled={!opsCanPrev}
                        onClick={() => opsApi?.scrollPrev()}
                        className="size-11 rounded-full text-foreground hover:border-primary hover:text-accent-energy tg-pressable"
                      >
                        <ArrowLeftOutlinedIcon className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Ver siguientes controles"
                        disabled={!opsCanNext}
                        onClick={() => opsApi?.scrollNext()}
                        className="size-11 rounded-full text-foreground hover:border-primary hover:text-accent-energy tg-pressable"
                      >
                        <ArrowRightOutlinedIcon className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  }
                />
              </ScrollReveal>

              <ScrollReveal delay={0.08}>
                <Carousel
                  setApi={setOpsApi}
                  opts={{
                    align: "start",
                    duration: 24,
                  }}
                  aria-label="Controles de operaciones y seguridad"
                  className="w-full"
                >
                  <CarouselContent className="-ml-4 sm:-ml-6 xl:-ml-8">
                    {OPERATIONAL_HIGHLIGHT_CARDS.map((card) => (
                      <CarouselItem
                        key={card.id}
                        className="pl-4 sm:pl-6 xl:pl-8 basis-[86%] sm:basis-1/2 lg:basis-1/3"
                      >
                        <article className="group h-full rounded-2xl border border-border bg-card overflow-hidden flex flex-col transition-colors duration-200 hover:border-primary/75">
                          {/* High-Resolution 16:10 Operational Documentary Photograph */}
                          <div className="relative aspect-[16/10] w-full bg-muted overflow-hidden">
                            <Image
                              src={card.imageSrc}
                              alt={card.imageAlt}
                              fill
                              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 86vw"
                              className="object-cover transition-transform duration-slow ease-out group-hover:scale-105"
                            />
                            <div className="relative z-10 p-4 flex items-center justify-between">
                              <span className="inline-flex rounded-full bg-card px-3 py-1 text-xs font-bold text-accent-energy">
                                {card.category}
                              </span>
                            </div>
                          </div>

                          {/* Spacious Editorial Card Body */}
                          <div className="p-6 xl:p-8 space-y-3 flex-1 flex flex-col justify-between">
                            <div className="space-y-2">
                              <h3 className="text-xl xl:text-2xl font-bold text-foreground leading-snug">
                                {card.title}
                              </h3>
                              <p className="text-sm xl:text-base text-muted-foreground leading-relaxed max-w-md">
                                {card.detail}
                              </p>
                            </div>
                          </div>
                        </article>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </ScrollReveal>

              {/* Accessible 44x44 Pagination Dots */}
              <div className="flex items-center justify-center gap-2">
                {Array.from({ length: opsSnapCount }, (_, i) => {
                  const active = i === opsSnapIndex;
                  return (
                    <Button
                      key={i}
                      type="button"
                      variant="ghost"
                      aria-label={`Página ${i + 1} de operaciones`}
                      aria-pressed={active}
                      onClick={() => opsApi?.scrollTo(i)}
                      className="size-11 p-0 hover:bg-transparent"
                    >
                      <span
                        className={cn(
                          "block h-2.5 rounded-full transition-colors duration-200",
                          active
                            ? "w-8 bg-foreground"
                            : "w-2.5 bg-border hover:bg-muted-foreground"
                        )}
                      />
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Enlarged 3x2 Prestige Client Showcase Tiles */}
            <div className="border-t border-border pt-16 sm:pt-18 space-y-8 sm:space-y-10">
              <ScrollReveal>
                <div className="text-center space-y-2">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                    Empresas que confían en nosotros
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Respaldo comprobado en energía, hidrocarburos, gran minería e
                    industria.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 xl:gap-8">
                {CLIENTS.map((client, idx) => (
                  <ScrollReveal key={client.name} delay={(idx % 3) * 0.08}>
                    <div className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 sm:p-8 xl:p-10 min-h-36 sm:min-h-52 transition-colors duration-200 hover:border-primary/75 hover:bg-muted/35">
                      <Image
                        src={client.logoSrc}
                        alt={`Logo corporativo de ${client.name}`}
                        width={client.width}
                        height={client.height}
                        loading="eager"
                        className="max-h-14 sm:max-h-20 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="text-xs sm:text-sm font-medium text-muted-foreground text-center">
                        {client.sector}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            9. PRE-FOOTER B2B CONVERSION BAND (Full Width & Distilled)
            ===================================================================== */}
        <section
          id="contacto-home"
          className="scroll-mt-24 relative bg-background pt-4 pb-24"
        >
          <div className="tg-container">
            <ScrollReveal>
              <div className="rounded-3xl bg-surface-dark text-surface-dark-foreground p-8 sm:p-12 xl:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="space-y-2.5 max-w-xl">
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-surface-dark-foreground">
                    ¿Listo para cotizar tu operación?
                  </h2>
                  <p className="text-base text-surface-dark-muted">
                    Atención directa desde nuestras bases en Lima y Arequipa a todo el
                    Perú.
                  </p>
                </div>

                <PreFooterCtaActions
                  onOpenQuote={() => openQuoteModal("combustibles")}
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="tg-container relative">
            <DotMatrixAccent className="absolute -bottom-26 right-4 sm:right-10 z-20" />
          </div>
        </section>
      </main>

      <SiteFooter onOpenQuote={openQuoteModal} onOpenLegal={openLegalModal} />

      <WhatsappFab />

      <QuoteModal
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        defaultService={quoteService}
        defaultRoute={quoteRoute}
      />

      <CorporateLegalModal
        open={legalOpen}
        onOpenChange={setLegalOpen}
        activeTab={legalTab}
        onTabChange={setLegalTab}
      />
    </>
  );
}
