"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftOutlinedIcon,
  ArrowRightOutlinedIcon,
  TruckOutlinedIcon,
} from "@/components/icons";
import type { DeckPhotoSlide } from "@/data/tagroup-home";
import { cn } from "@/lib/utils";

/** Three subtle amber-orange plus accents beside section titles (mirroring transaltisa.pe) */
export function PlusAccentMark({ className }: { className?: string }) {
  return (
    <svg
      width="42"
      height="36"
      viewBox="0 0 42 36"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0 text-accent-energy", className)}
    >
      <path d="M13 10V24M6 17H20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M30 3V15M24 9H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 21V29M29 25H37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** 5x4 architectural dot grid bridging dark hero and pre-footer transitions */
export function DotMatrixAccent({ className }: { className?: string }) {
  return (
    <svg
      width="82"
      height="64"
      viewBox="0 0 82 64"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none text-muted-foreground/45", className)}
    >
      {[6, 23, 40, 57, 74].map((cx) =>
        [6, 23, 40, 57].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="currentColor" />
        ))
      )}
    </svg>
  );
}

/** Crisp directional amber/orange triangle matching transaltisa.pe subheadings and footer headers */
export function TriMarker({ className }: { className?: string }) {
  return (
    <svg
      width="9"
      height="10"
      viewBox="0 0 9 10"
      fill="none"
      aria-hidden="true"
      className={cn("inline-block shrink-0 text-accent-energy", className)}
    >
      <path d="M1 1L8 5L1 9V1Z" fill="currentColor" />
    </svg>
  );
}

interface SectionTitleRowProps {
  title: string;
  subtitle?: string;
  moreHref?: string;
  moreLabel?: string;
  centered?: boolean;
  rightSlot?: React.ReactNode;
}

export function SectionTitleRow({
  title,
  subtitle,
  moreHref,
  moreLabel = "Más info",
  centered = false,
  rightSlot,
}: SectionTitleRowProps) {
  if (centered) {
    return (
      <div className="flex flex-col items-center text-center gap-2">
        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-foreground">
          {title}
          <PlusAccentMark className="ml-3 inline-block align-baseline" />
        </h2>
        {subtitle && (
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-foreground">
          {title}
          <PlusAccentMark className="ml-3 inline-block align-baseline" />
        </h2>
        {subtitle && (
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        {rightSlot}
        {moreHref && (
          <Link
            href={moreHref}
            className="group inline-flex min-h-11 items-center border-b-2 border-primary pb-1 text-sm font-semibold text-foreground hover:text-accent-energy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            <span className="whitespace-nowrap">
              {moreLabel}
              <ArrowRightOutlinedIcon
                className="ml-2 inline-block size-3.5 -rotate-45 align-middle text-accent-energy"
                aria-hidden="true"
              />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

interface StackedPhotoDeckProps {
  slides: DeckPhotoSlide[];
  ariaLabel: string;
  activeIndex?: number;
  onIndexChange?: (nextIndex: number) => void;
}

const DECK_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STEP_OFFSET_PX = 16;

interface ShuffleState {
  cardIndex: number;
  dir: "next" | "prev";
  phase: "peel" | "tuck";
}

/**
 * 3D cascading square photo deck with physical send-to-back / bring-to-front
 * card-shuffle choreography: all cards stay mounted with their real photographs
 * visible in the diagonal cascade; advancing peels the front card out to the side,
 * flips its z-order clear of the deck, and tucks it into the back slot while the
 * waiting card behind glides forward to the front.
 */
export function StackedPhotoDeck({
  slides,
  ariaLabel,
  activeIndex,
  onIndexChange,
}: StackedPhotoDeckProps) {
  const prefersReducedMotion = useReducedMotion();
  const [internalIndex, setInternalIndex] = React.useState(0);
  const [shuffle, setShuffle] = React.useState<ShuffleState | null>(null);

  const touchStartX = React.useRef<number | null>(null);
  const peelTimerRef = React.useRef<number | null>(null);
  const doneTimerRef = React.useRef<number | null>(null);

  const total = slides.length;
  const index = activeIndex !== undefined ? activeIndex % total : internalIndex;

  const clearShuffleTimers = React.useCallback(() => {
    if (peelTimerRef.current !== null) {
      window.clearTimeout(peelTimerRef.current);
      peelTimerRef.current = null;
    }
    if (doneTimerRef.current !== null) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => clearShuffleTimers();
  }, [clearShuffleTimers]);

  const updateIndex = React.useCallback(
    (target: number, dir: "next" | "prev") => {
      const normalized = ((target % total) + total) % total;
      if (normalized === index) return;

      clearShuffleTimers();

      const animatedCardIndex = dir === "next" ? index : normalized;

      if (onIndexChange) {
        onIndexChange(normalized);
      } else {
        setInternalIndex(normalized);
      }

      if (prefersReducedMotion) {
        setShuffle(null);
        return;
      }

      setShuffle({
        cardIndex: animatedCardIndex,
        dir,
        phase: "peel",
      });

      peelTimerRef.current = window.setTimeout(() => {
        setShuffle((curr) =>
          curr && curr.cardIndex === animatedCardIndex
            ? { ...curr, phase: "tuck" }
            : curr
        );
      }, 220);

      doneTimerRef.current = window.setTimeout(() => {
        setShuffle(null);
      }, 500);
    },
    [clearShuffleTimers, index, onIndexChange, prefersReducedMotion, total]
  );

  const prev = () => updateIndex(index - 1, "prev");
  const next = () => updateIndex(index + 1, "next");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
  };

  return (
    <div
      className="relative z-0 isolate w-full max-w-120 sm:max-w-136 lg:max-w-144 xl:max-w-156 mx-auto lg:ml-auto lg:mr-0 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="group relative pl-9 pt-9 pb-4 pr-3 sm:pl-12 sm:pt-12 sm:pb-5 sm:pr-5 lg:pl-13 lg:pt-13 lg:pr-4 select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Deepest dark architectural backplate anchoring the top-left cascade */}
        <div inert aria-hidden="true" className="contents">
          <div
            style={{
              transform: `translate3d(-${total * STEP_OFFSET_PX - 4}px, -${total * STEP_OFFSET_PX - 4}px, 0) scale(0.95)`,
            }}
            className="pointer-events-none absolute top-9 left-9 right-3 bottom-4 sm:top-12 sm:left-12 sm:right-5 sm:bottom-5 lg:top-13 lg:left-13 lg:right-4 z-0 rounded-md bg-surface-dark origin-bottom-right"
          />
        </div>

        {/* Subtle circular orbital accent arc behind bottom-right dot */}
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-0 text-border"
        >
          <circle
            cx="30"
            cy="30"
            r="28"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </svg>

        {/* Active Aspect-Square Stage Hosting All Persistently Mounted Real Photo Cards */}
        <div className="relative aspect-square w-full">
          {slides.map((slide, slideIdx) => {
            const depth = ((slideIdx - index) % total + total) % total;
            const isFront = depth === 0;
            const isShufflingThis = shuffle?.cardIndex === slideIdx;

            const restX = -depth * STEP_OFFSET_PX;
            const restY = -depth * STEP_OFFSET_PX;
            const restScale = 1 - depth * 0.016;

            let targetX: number | string = restX;
            let targetY: number = restY;
            let targetRotate = 0;
            let targetScale = restScale;
            let zIndex = total - depth + 2;

            if (isShufflingThis && shuffle) {
              if (shuffle.dir === "next") {
                if (shuffle.phase === "peel") {
                  // Phase 1: outgoing front card peels off to the right while STILL on top
                  targetX = "102%";
                  targetY = 18;
                  targetRotate = 4.5;
                  targetScale = 0.94;
                  zIndex = total + 4;
                } else {
                  // Phase 2: now clear of the deck, drops to lowest z-index and tucks into rear slot
                  targetX = restX;
                  targetY = restY;
                  targetRotate = 0;
                  targetScale = restScale;
                  zIndex = 1;
                }
              } else {
                if (shuffle.phase === "peel") {
                  // Phase 1 (Prev): rear card pulls out to the left while still behind the deck
                  targetX = "-102%";
                  targetY = -12;
                  targetRotate = -4.5;
                  targetScale = 0.95;
                  zIndex = 1;
                } else {
                  // Phase 2 (Prev): rises above the deck and lands smoothly on the front
                  targetX = 0;
                  targetY = 0;
                  targetRotate = 0;
                  targetScale = 1;
                  zIndex = total + 4;
                }
              }
            }

            return (
              <div
                key={slide.id}
                aria-hidden={!isFront || undefined}
                inert={!isFront || undefined}
                className="contents"
              >
                <motion.div
                  initial={false}
                  animate={{
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : isShufflingThis
                        ? {
                            duration: shuffle?.phase === "peel" ? 0.22 : 0.28,
                            ease: DECK_EASE_OUT,
                          }
                        : {
                            duration: 0.42,
                            ease: DECK_EASE_OUT,
                          }
                  }
                  style={{ zIndex }}
                  className={cn(
                    "absolute inset-0 rounded-md bg-card border border-border flex flex-col justify-between p-5 sm:p-7 overflow-hidden origin-bottom-right will-change-transform",
                    !isFront && "pointer-events-none"
                  )}
                >
                {slide.imageSrc ? (
                  <>
                    <Image
                      src={slide.imageSrc}
                      alt={isFront ? (slide.imageAlt ?? slide.caption) : ""}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 580px, 92vw"
                      className="object-cover"
                    />
                    {/* Depth shading on rear stacked cards so front card leads clearly */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 transition-opacity duration-base",
                        depth === 0
                          ? "opacity-0 bg-surface-dark/25"
                          : depth === 1
                            ? "opacity-100 bg-surface-dark/25"
                            : "opacity-100 bg-surface-dark/45"
                      )}
                    />
                  </>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 200"
                    className="pointer-events-none absolute inset-0 size-full text-border/55"
                  >
                    <line x1="0" y1="50" x2="200" y2="50" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="0" y1="150" x2="200" y2="150" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="0" x2="50" y2="200" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="150" y1="0" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
                  </svg>
                )}

                {isFront && (
                  <>
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-card px-3.5 py-1 text-xs font-bold text-accent-energy">
                        {slide.tag}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-card px-2.5 py-1 text-xs font-semibold tabular-nums text-foreground">
                        {slide.spec} / 0{total}
                      </span>
                    </div>

                    {!slide.imageSrc && (
                      <div
                        aria-hidden="true"
                        className="relative z-10 my-auto mx-auto flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground/65"
                      >
                        <TruckOutlinedIcon className="size-7" />
                      </div>
                    )}

                    <div className="relative z-10 mt-auto">
                      <div className="rounded-xl bg-card px-4 py-3">
                        <p className="text-base sm:text-lg font-bold text-foreground leading-snug">
                          {slide.caption}
                        </p>
                      </div>
                    </div>
                  </>
                )}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Signature circular accent dot on bottom-right corner */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-1 z-20 size-3.5 rounded-full bg-accent-energy"
        />
      </div>

      {/* Controls right below stack (44x44 touch targets) */}
      <div className="mt-1 pl-9 pr-3 sm:pl-12 sm:pr-5 lg:pl-13 lg:pr-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={prev}
            aria-label="Imagen anterior"
            className="size-11 shrink-0 rounded-full text-foreground hover:text-accent-energy tg-pressable"
          >
            <ArrowLeftOutlinedIcon className="size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={next}
            aria-label="Imagen siguiente"
            className="size-11 shrink-0 rounded-full text-foreground hover:text-accent-energy tg-pressable"
          >
            <ArrowRightOutlinedIcon className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex items-center shrink-0">
          {slides.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <Button
                key={slide.id}
                type="button"
                variant="ghost"
                onClick={() => updateIndex(i, i >= index ? "next" : "prev")}
                aria-label={`Ver fotografía ${i + 1}: ${slide.tag}`}
                aria-pressed={isCurrent}
                className="size-11 shrink-0 p-0 hover:bg-transparent"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-colors duration-200",
                    isCurrent
                      ? "w-7 bg-accent-energy"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  )}
                />
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
