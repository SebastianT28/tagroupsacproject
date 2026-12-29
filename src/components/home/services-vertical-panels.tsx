"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  ArrowRightOutlinedIcon,
  PlusOutlinedIcon,
} from "@/components/icons";
import {
  SERVICE_PANELS,
  type ServicePanelItem,
} from "@/data/tagroup-home";
import { cn } from "@/lib/utils";

const EASE_OUT_QUINT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Full-bleed photographic backdrop for each service panel.
 * Collapsed strips apply optical blur; expanded panels keep the full photograph
 * unobstructed with only a soft top vignette so top-left title and top-right CTA read cleanly.
 */
function ServicePanelBackdrop({
  panel,
  blurred,
  bottomScrim = false,
}: {
  panel: ServicePanelItem;
  blurred: boolean;
  bottomScrim?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {panel.imageSrc && (
        <>
          <Image
            src={panel.imageSrc}
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1024px) 62vw, 100vw"
            className={cn(
              "object-cover transition-[filter,transform] duration-slow ease-out",
              blurred ? "blur-xs scale-105" : "blur-none scale-100"
            )}
          />
          {blurred ? (
            <div className="absolute inset-0 bg-surface-dark/45 transition-opacity duration-slow" />
          ) : (
            <>
              <div className="absolute inset-x-0 top-0 h-44 sm:h-52 bg-gradient-to-b from-surface-dark/80 to-transparent transition-opacity duration-slow" />
              {bottomScrim && (
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-dark/70 to-transparent transition-opacity duration-slow" />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

function DesktopVerticalPanels({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const hoverTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const scheduleHover = (index: number, pointerType: string) => {
    if (pointerType !== "mouse") return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      onSelect(index);
    }, 65);
  };

  const cancelHover = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handlePanelKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    idx: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      if (idx !== activeIndex) {
        e.preventDefault();
        onSelect(idx);
      }
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onSelect((idx + 1) % SERVICE_PANELS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onSelect((idx - 1 + SERVICE_PANELS.length) % SERVICE_PANELS.length);
    }
  };

  return (
    <div
      aria-label="Servicios principales en paneles expandibles"
      className="hidden lg:flex h-128 xl:h-160 2xl:h-168 w-full overflow-hidden bg-surface-dark text-surface-dark-foreground border-y border-surface-dark-border"
    >
      {SERVICE_PANELS.map((panel, idx) => {
        const isActive = idx === activeIndex;

        return (
          <motion.article
            key={panel.id}
            initial={false}
            animate={{ flexGrow: isActive ? 4.8 : 1 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.36, ease: EASE_OUT_QUINT }
            }
            onPointerEnter={(e) => scheduleHover(idx, e.pointerType)}
            onPointerLeave={cancelHover}
            onClick={() => {
              if (!isActive) onSelect(idx);
            }}
            onKeyDown={(e) => handlePanelKeyDown(e, idx)}
            role={isActive ? undefined : "button"}
            tabIndex={isActive ? undefined : 0}
            aria-label={
              isActive ? undefined : `Expandir servicio ${panel.title}`
            }
            className={cn(
              "group relative min-w-0 flex-1 basis-0 overflow-hidden border-r border-surface-dark-border last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              isActive
                ? "bg-surface-dark"
                : "cursor-pointer bg-surface-dark-elevated hover:bg-surface-dark"
            )}
          >
            <ServicePanelBackdrop panel={panel} blurred={!isActive} />

            {isActive ? (
              <div className="relative z-10 flex w-full items-start justify-between gap-8 p-8 xl:p-12 2xl:p-14">
                {/* Top-Left Clean Title (No Box, No Icon, No Description) */}
                <motion.h3
                  key={`title-${panel.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.05, ease: EASE_OUT_QUINT }}
                  className="text-2xl lg:text-3xl xl:text-5xl font-bold tracking-tight text-surface-dark-foreground leading-tight max-w-xl"
                >
                  {panel.title}
                </motion.h3>

                {/* Top-Right High-Visibility White Button with Dark Text */}
                <motion.div
                  key={`cta-${panel.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.08, ease: EASE_OUT_QUINT }}
                  className="shrink-0"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    asChild
                    className="h-12 rounded-full px-6 font-bold border-transparent shadow-none hover:bg-accent tg-pressable"
                  >
                    <Link href={panel.href}>
                      <span>Ver detalle</span>
                      <ArrowRightOutlinedIcon
                        className="ml-2 size-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            ) : (
              <div className="relative z-10 flex size-full flex-col items-center justify-between py-8 px-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-surface-dark-border bg-surface-dark/70 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <PlusOutlinedIcon className="size-4" />
                </span>
                <span className="tg-vertical-label text-lg xl:text-xl font-bold tracking-tight text-surface-dark-foreground whitespace-nowrap select-none group-hover:text-primary transition-colors">
                  {panel.shortTitle}
                </span>
                <span aria-hidden="true" className="size-10 shrink-0" />
              </div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}

function TabletServicesGrid() {
  return (
    <div className="tg-container hidden sm:grid lg:hidden grid-cols-2 gap-4">
      {SERVICE_PANELS.map((panel) => (
        <article
          key={panel.id}
          className="relative min-h-72 rounded-2xl overflow-hidden bg-surface-dark text-surface-dark-foreground p-6 flex flex-col justify-between"
        >
          <ServicePanelBackdrop panel={panel} blurred={false} bottomScrim />

          <h3 className="relative z-10 text-xl font-bold tracking-tight text-surface-dark-foreground leading-snug">
            {panel.title}
          </h3>

          <div className="relative z-10 flex justify-end pt-6">
            <Button
              variant="secondary"
              asChild
              className="h-11 shrink-0 rounded-full px-6 font-bold border-transparent shadow-none hover:bg-accent tg-pressable"
            >
              <Link href={panel.href}>
                <span>Ver detalle</span>
                <ArrowRightOutlinedIcon
                  className="ml-2 size-3.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}

function MobileServicesStack({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="tg-container flex flex-col gap-3 sm:hidden">
      {SERVICE_PANELS.map((panel, idx) => {
        const isActive = idx === activeIndex;

        if (isActive) {
          return (
            <AnimatePresence key={panel.id} mode="wait" initial={false}>
              <motion.article
                key={`mobile-open-${panel.id}`}
                initial={{ opacity: 0.85 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="relative min-h-76 rounded-2xl overflow-hidden bg-surface-dark text-surface-dark-foreground p-6 flex flex-col justify-between"
              >
                <ServicePanelBackdrop
                  panel={panel}
                  blurred={false}
                  bottomScrim
                />

                <h3 className="relative z-10 text-2xl font-bold tracking-tight text-surface-dark-foreground leading-snug">
                  {panel.title}
                </h3>

                <div className="relative z-10 flex justify-end pt-6">
                  <Button
                    variant="secondary"
                    asChild
                    className="h-11 shrink-0 rounded-full px-6 font-bold border-transparent shadow-none hover:bg-accent tg-pressable"
                  >
                    <Link href={panel.href}>
                      <span>Ver detalle</span>
                      <ArrowRightOutlinedIcon
                        className="ml-2 size-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </motion.article>
            </AnimatePresence>
          );
        }

        return (
          <Button
            key={panel.id}
            type="button"
            variant="outline"
            aria-expanded={false}
            onClick={() => onSelect(idx)}
            className="min-h-14 w-full justify-between rounded-2xl border-border bg-card px-6 py-4 text-foreground hover:border-primary/75 hover:bg-muted/50 hover:text-foreground tg-pressable"
          >
            <span className="text-base font-bold text-left">
              {panel.shortTitle}
            </span>
            <PlusOutlinedIcon
              className="size-4 shrink-0 text-accent-energy"
              aria-hidden="true"
            />
          </Button>
        );
      })}
    </div>
  );
}

export function ServicesVerticalPanels() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <div className="w-full">
      <DesktopVerticalPanels
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
      <TabletServicesGrid />
      <MobileServicesStack
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  );
}
