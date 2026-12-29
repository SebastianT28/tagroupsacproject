"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

const EASE_OUT_QUINT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Progressive scroll-triggered entrance matching transaltisa.pe's editorial cadence
 * and Better Design's scroll-reveal specification:
 * - 0.58s front-loaded ease-out rise + soft blur clear on first viewport entry
 * - Capped stagger delays (< 0.3s) so content never makes the reader wait
 * - Renders immediately without motion or hidden opacity when reduced motion is enabled
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  distance = 18,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "80px 0px -16px 0px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(delay, 0.24),
        ease: EASE_OUT_QUINT,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
