"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  ArrowLeftOutlinedIcon,
  ArrowRightOutlinedIcon,
} from "@/components/icons";
import { CERTIFICATION_CARDS } from "@/data/tagroup-home";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";
import { SectionTitleRow } from "./section-decor";

const CERT_AUTOPLAY_MS = 3200;

export function CertificationsCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [api, setApi] = React.useState<CarouselApi>();
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [tabHidden, setTabHidden] = React.useState(false);

  React.useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  React.useEffect(() => {
    if (!api) return;
    const onPointerDown = () => setDragging(true);
    const onSettle = () => setDragging(false);
    const onPointerUp = () => setDragging(false);

    api.on("pointerDown", onPointerDown);
    api.on("settle", onSettle);
    api.on("pointerUp", onPointerUp);
    return () => {
      api.off("pointerDown", onPointerDown);
      api.off("settle", onSettle);
      api.off("pointerUp", onPointerUp);
    };
  }, [api]);

  const isPaused = Boolean(
    hovered || focused || dragging || tabHidden || prefersReducedMotion
  );

  React.useEffect(() => {
    if (!api || isPaused) return;
    const id = window.setInterval(() => {
      api.scrollNext();
    }, CERT_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, isPaused]);

  return (
    <section
      id="homologacion"
      aria-label="Certificaciones y homologaciones oficiales"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      className="scroll-mt-24 bg-background py-16 sm:py-24 border-t border-border/60"
    >
      <div className="tg-container space-y-12">
        <ScrollReveal>
          <SectionTitleRow
            title="Certificaciones"
            moreHref="/nosotros/certificaciones"
            moreLabel="Ver detalle"
            rightSlot={
              <div className="flex sm:hidden items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Certificación anterior"
                  onClick={() => api?.scrollPrev()}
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
                  aria-label="Siguiente certificación"
                  onClick={() => api?.scrollNext()}
                  className="size-11 rounded-full text-foreground hover:border-primary hover:text-accent-energy tg-pressable"
                >
                  <ArrowRightOutlinedIcon
                    className="size-4"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            }
          />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="flex items-center gap-2 sm:gap-4 xl:gap-6">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Certificación anterior"
              onClick={() => api?.scrollPrev()}
              className="hidden sm:inline-flex size-11 shrink-0 rounded-full text-foreground hover:bg-accent hover:text-accent-energy tg-pressable"
            >
              <ArrowLeftOutlinedIcon
                className="size-5 sm:size-6"
                aria-hidden="true"
              />
            </Button>

            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: true,
                duration: 28,
              }}
              aria-label="Carrusel automático de certificaciones oficiales"
              className="min-w-0 flex-1"
            >
              <CarouselContent className="-ml-4 sm:-ml-6 py-2">
                {CERTIFICATION_CARDS.map((cert) => (
                  <CarouselItem
                    key={cert.id}
                    className="pl-4 sm:pl-6 basis-[58%] sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <article className="group aspect-square rounded-2xl border border-border bg-card p-6 sm:p-8 flex items-center justify-center transition-colors duration-200 hover:border-primary/75">
                      <Image
                        src={cert.logoSrc}
                        alt={cert.logoAlt}
                        width={cert.logoWidth}
                        height={cert.logoHeight}
                        loading="eager"
                        className={cn(
                          "w-auto object-contain select-none transition-transform duration-200 ease-out group-hover:scale-105",
                          cert.logoFormat === "seal"
                            ? "max-h-30 sm:max-h-34 xl:max-h-36 max-w-[82%]"
                            : "max-h-18 sm:max-h-20 xl:max-h-22 max-w-[88%]"
                        )}
                      />
                    </article>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Siguiente certificación"
              onClick={() => api?.scrollNext()}
              className="hidden sm:inline-flex size-11 shrink-0 rounded-full text-foreground hover:bg-accent hover:text-accent-energy tg-pressable"
            >
              <ArrowRightOutlinedIcon
                className="size-5 sm:size-6"
                aria-hidden="true"
              />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
