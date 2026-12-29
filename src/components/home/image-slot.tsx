import { cn } from "@/lib/utils";

interface ImageSlotProps {
  title: string;
  spec: string;
  aspectClass?: string;
  className?: string;
}

/**
 * Architectural empty media container reserved for client-supplied photography.
 * Intentionally flat and neutral (no placeholder gradients or stock imagery)
 * so real TAGROUP S.A.C. photos can drop straight into each slot once delivered.
 */
export function ImageSlot({
  title,
  spec,
  aspectClass = "aspect-[4/3]",
  className,
}: ImageSlotProps) {
  return (
    <div
      role="img"
      aria-label={`Espacio reservado para fotografía: ${title}`}
      className={cn(
        "relative w-full overflow-hidden rounded-lg bg-muted flex flex-col justify-between p-5",
        aspectClass,
        className
      )}
    >
      {/* Subtle architectural corner crop marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-border"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-border"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-border"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-border"
      />

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Fotografía pendiente
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {spec}
        </span>
      </div>

      <div className="max-w-sm">
        <p className="text-sm font-medium text-foreground leading-snug">
          {title}
        </p>
      </div>
    </div>
  );
}
