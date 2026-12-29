"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const CELL = { type: "spring", stiffness: 520, damping: 34, mass: 0.45 } as const;

const SEG =
  "px-3 py-[0.4375rem] text-center text-[0.8125rem] font-medium leading-[1.125rem] tracking-[-0.01em] whitespace-nowrap";

export type SegmentedOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SegmentedControlProps = {
  options: SegmentedOption[];
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  /** The field's key in a form, so a failed send can move the focus here. */
  name?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

/** Pass an empty `value` while nothing is chosen. Leave `value` out, and the control starts on its first option. */
export function SegmentedControl(props: SegmentedControlProps) {
  const { options, label, value, defaultValue, onValueChange, className = "", name } = props;
  const count = Math.max(1, options.length);
  const template = `repeat(${count}, minmax(0, 1fr))`;

  const [internal, setInternal] = useState(defaultValue);
  const [hovered, setHovered] = useState(-1);

  // `value={choice || undefined}` still belongs to the parent: it means nothing is chosen yet.
  const controlled = "value" in props;
  const current = controlled ? (value ?? "") : (internal ?? options[0]?.value ?? "");
  const found = options.findIndex((o) => o.value === current);
  // An empty value means nothing is chosen yet, so no option may look or read as selected.
  const chosen = found >= 0;
  const index = found;
  const firstEnabled = options.findIndex((o) => !o.disabled);
  const tabStop = chosen ? index : firstEnabled;

  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const emit = useRef(onValueChange);
  emit.current = onValueChange;

  const reduced = useReducedMotion();
  const pos = useMotionValue(Math.max(0, index));
  const thumbX = useTransform(pos, (v) => `${v * 100}%`);
  const maskX = useTransform(pos, (v) => `${v * -100}%`);

  const shown = useRef(chosen);
  useEffect(() => {
    const appears = !shown.current;
    shown.current = chosen;
    if (!chosen) return;
    // The thumb appears on the first choice instead of sliding in from an option nobody chose.
    if (reduced || appears) {
      pos.set(index);
      return;
    }
    const controls = animate(pos, index, CELL);
    return () => controls.stop();
  }, [chosen, index, reduced, pos]);

  const select = useCallback(
    (next: string) => {
      if (!controlled) setInternal(next);
      if (next !== current) emit.current?.(next);
    },
    [controlled, current],
  );

  const seek = useCallback(
    (from: number, dir: number) => {
      let i = from;
      for (let k = 0; k < count; k++) {
        i = (i + dir + count) % count;
        if (!options[i]?.disabled) return i;
      }
      return from;
    },
    [count, options],
  );

  const go = useCallback(
    (i: number) => {
      const option = options[i];
      if (!option || option.disabled) return;
      buttons.current[i]?.focus();
      select(option.value);
    },
    [options, select],
  );

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(seek(i, 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(seek(i, -1));
    } else if (e.key === "Home") {
      e.preventDefault();
      go(seek(count - 1, 1));
    } else if (e.key === "End") {
      e.preventDefault();
      go(seek(0, -1));
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-invalid={props["aria-invalid"]}
      aria-describedby={props["aria-describedby"]}
      className={`relative inline-block select-none rounded-lg border border-border bg-muted p-[0.1875rem] ${className}`}
    >
      <div
        className="relative grid"
        style={{ gridTemplateColumns: template, touchAction: "manipulation" }}
      >
        {options.map((option, i) => (
          <span
            key={option.value}
            aria-hidden
            className={`${SEG} pointer-events-none ${
              option.disabled
                ? "text-muted-foreground/70"
                : hovered === i && i !== index
                  ? "text-foreground"
                  : "text-muted-foreground"
            }`}
          >
            {option.label}
          </span>
        ))}

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden rounded-md bg-primary bg-[image:var(--selection-face,linear-gradient(180deg,oklch(1_0_0/0.18),transparent_48%,oklch(0_0_0/0.055)))] shadow-[var(--selection-shadow,inset_0_0.0625rem_0_oklch(1_0_0/0.24),inset_0_-0.0625rem_0_oklch(0_0_0/0.12),0_0.0625rem_0.1875rem_oklch(0_0_0/0.15))]"
          style={{ width: `${100 / count}%`, x: thumbX, opacity: chosen ? 1 : 0 }}
          initial={false}
        >
          <motion.div
            className="absolute inset-0"
            style={{ x: maskX }}
            initial={false}
          >
            <div
              className="absolute inset-y-0 left-0 grid"
              style={{ width: `${count * 100}%`, gridTemplateColumns: template }}
            >
              {options.map((option) => (
                <span
                  key={option.value}
                  className={`${SEG} text-primary-foreground`}
                >
                  {option.label}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
        <div
          className="absolute inset-0 grid"
          style={{ gridTemplateColumns: template }}
          onPointerLeave={() => setHovered(-1)}
        >
          {options.map((option, i) => (
            <button
              key={option.value}
              ref={(node) => {
                buttons.current[i] = node;
              }}
              type="button"
              role="radio"
              name={i === tabStop ? name : undefined}
              aria-checked={i === index}
              aria-disabled={option.disabled || undefined}
              tabIndex={i === tabStop ? 0 : -1}
              onClick={() => !option.disabled && select(option.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={() => !option.disabled && setHovered(i)}
              className="cursor-default rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
            >
              <span className="sr-only">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
