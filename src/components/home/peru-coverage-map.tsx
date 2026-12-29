"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BankOutlinedIcon,
  EnvironmentOutlinedIcon,
  GlobalOutlinedIcon,
  ReloadOutlinedIcon,
} from "@/components/icons";
import { COVERAGE_POLES, type CoveragePole } from "@/data/tagroup-home";
import { cn } from "@/lib/utils";
import {
  mountPeru3DEngine,
  POLES_3D,
  type Peru3DEngineController,
  type ProjectedPinPosition,
} from "./peru-3d-engine";

type ClusterKey = "selva" | "lima" | "arequipa" | "sierra-sur" | "terminales-sur";

const CLUSTER_DEFAULT_POLE: Record<ClusterKey, string> = {
  selva: "pucallpa",
  lima: "lima",
  arequipa: "arequipa",
  "sierra-sur": "cusco",
  "terminales-sur": "mollendo",
};

/**
 * Enlarged Frameless Vertical White 3D Relief Map of Peru (25 real INEI departments):
 * - Pure white section ground (`bg-background`) with subtle concentric radial waves
 * - Enlarged upright vertical white 3D extruded Peru relief (`alpha: true`, zero dark background box)
 * - Live circulating city-to-city location pulses traveling along 3D arched corridors
 * - Enlarged lateral callouts connected via live-tracking 90-degree orthogonal leader lines
 * - Enlarged 9-city selector bar with brief operational description (zero redundant quote CTA)
 */
export function PeruCoverageMap() {
  const [selectedId, setSelectedId] = React.useState<string>("lima");
  const [hoveredClusterPole, setHoveredClusterPole] = React.useState<
    string | null
  >(null);
  const [webglReady, setWebglReady] = React.useState<boolean>(true);
  const [hoveredDept, setHoveredDept] = React.useState<{
    name: string;
    status: string;
  } | null>(null);

  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const cityTrackRef = React.useRef<HTMLDivElement>(null);
  const cityBtnRefs = React.useRef<Record<string, HTMLButtonElement | null>>(
    {}
  );
  const controllerRef = React.useRef<Peru3DEngineController | null>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const lastHoveredDeptRef = React.useRef<string | null>(null);

  // Callout DOM refs so orthogonal leader lines track enlarged callout boxes accurately
  const calloutSelvaRef = React.useRef<HTMLDivElement | null>(null);
  const calloutLimaRef = React.useRef<HTMLDivElement | null>(null);
  const calloutArequipaRef = React.useRef<HTMLDivElement | null>(null);
  const calloutSierraRef = React.useRef<HTMLDivElement | null>(null);
  const calloutTerminalesRef = React.useRef<HTMLDivElement | null>(null);

  // Live orthogonal leader polyline refs synced imperatively at 60fps without React re-renders
  const lineSelvaMainRef = React.useRef<SVGPolylineElement | null>(null);
  const lineSelvaForkRef = React.useRef<SVGPolylineElement | null>(null);
  const lineLimaRef = React.useRef<SVGPolylineElement | null>(null);
  const lineArequipaRef = React.useRef<SVGPolylineElement | null>(null);
  const lineSierraRef = React.useRef<SVGPolylineElement | null>(null);
  const lineTerminalesRef = React.useRef<SVGPolylineElement | null>(null);
  const cityMicroTagRefs = React.useRef<Record<string, HTMLSpanElement | null>>(
    {}
  );

  const visualPoleId = hoveredClusterPole ?? selectedId;
  const activePole: CoveragePole =
    COVERAGE_POLES.find((p) => p.id === selectedId) ?? COVERAGE_POLES[2];
  const visualCluster: ClusterKey =
    (POLES_3D.find((p) => p.id === visualPoleId)?.cluster as ClusterKey) ??
    "lima";

  React.useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const getCalloutAnchor = (
      el: HTMLDivElement | null,
      wrapRect: DOMRect,
      side: "right" | "left",
      fallbackX: number,
      fallbackY: number
    ): { x: number; y: number } => {
      if (!el) return { x: fallbackX, y: fallbackY };
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) {
        return { x: fallbackX, y: fallbackY };
      }
      return {
        x: side === "right" ? r.right - wrapRect.left : r.left - wrapRect.left,
        y: r.top - wrapRect.top + r.height * 0.5,
      };
    };

    const applyProjectedPins = (pins: ProjectedPinPosition[]) => {
      const stageEl = stageRef.current;
      const wrapEl = wrapperRef.current;
      if (!stageEl || !wrapEl) return;

      const stageRect = stageEl.getBoundingClientRect();
      const wrapRect = wrapEl.getBoundingClientRect();
      const offsetX = stageRect.left - wrapRect.left;
      const offsetY = stageRect.top - wrapRect.top;
      const wrapW = wrapRect.width;

      const byId: Record<string, { x: number; y: number; visible: boolean }> =
        {};
      for (const p of pins) {
        const gx = offsetX + p.anchorX;
        const gy = offsetY + p.anchorY;
        byId[p.id] = { x: gx, y: gy, visible: p.visible };

        const microEl = cityMicroTagRefs.current[p.id];
        if (microEl) {
          microEl.style.opacity = p.visible ? "1" : "0";
          microEl.style.transform = `translate3d(${p.anchorX.toFixed(1)}px, ${(p.anchorY - 16).toFixed(1)}px, 0) translate(-50%, -100%)`;
        }
      }

      if (lineSelvaMainRef.current && byId.tarapoto && byId.pucallpa) {
        const anchor = getCalloutAnchor(
          calloutSelvaRef.current,
          wrapRect,
          "right",
          320,
          140
        );
        const elbowX = Math.min(byId.tarapoto.x - 28, byId.pucallpa.x - 38);
        lineSelvaMainRef.current.setAttribute(
          "points",
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${elbowX.toFixed(1)},${anchor.y.toFixed(1)} ${elbowX.toFixed(1)},${byId.tarapoto.y.toFixed(1)} ${byId.tarapoto.x.toFixed(1)},${byId.tarapoto.y.toFixed(1)}`
        );
        if (lineSelvaForkRef.current) {
          lineSelvaForkRef.current.setAttribute(
            "points",
            `${elbowX.toFixed(1)},${anchor.y.toFixed(1)} ${elbowX.toFixed(1)},${byId.pucallpa.y.toFixed(1)} ${byId.pucallpa.x.toFixed(1)},${byId.pucallpa.y.toFixed(1)}`
          );
        }
      }

      if (lineLimaRef.current && byId.lima) {
        const anchor = getCalloutAnchor(
          calloutLimaRef.current,
          wrapRect,
          "right",
          320,
          360
        );
        const midX = (anchor.x + byId.lima.x) * 0.56;
        lineLimaRef.current.setAttribute(
          "points",
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${byId.lima.y.toFixed(1)} ${byId.lima.x.toFixed(1)},${byId.lima.y.toFixed(1)}`
        );
      }

      if (lineArequipaRef.current && byId.arequipa) {
        const anchor = getCalloutAnchor(
          calloutArequipaRef.current,
          wrapRect,
          "right",
          348,
          560
        );
        const midX = (anchor.x + byId.arequipa.x) * 0.62;
        lineArequipaRef.current.setAttribute(
          "points",
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${byId.arequipa.y.toFixed(1)} ${byId.arequipa.x.toFixed(1)},${byId.arequipa.y.toFixed(1)}`
        );
      }

      if (lineSierraRef.current && byId.cusco) {
        const anchor = getCalloutAnchor(
          calloutSierraRef.current,
          wrapRect,
          "left",
          wrapW - 320,
          380
        );
        const midX = (anchor.x + byId.cusco.x) * 0.52;
        lineSierraRef.current.setAttribute(
          "points",
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${byId.cusco.y.toFixed(1)} ${byId.cusco.x.toFixed(1)},${byId.cusco.y.toFixed(1)}`
        );
      }

      if (lineTerminalesRef.current && byId.ilo) {
        const anchor = getCalloutAnchor(
          calloutTerminalesRef.current,
          wrapRect,
          "left",
          wrapW - 320,
          565
        );
        const midX = (anchor.x + byId.ilo.x) * 0.52;
        lineTerminalesRef.current.setAttribute(
          "points",
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${anchor.y.toFixed(1)} ${midX.toFixed(1)},${byId.ilo.y.toFixed(1)} ${byId.ilo.x.toFixed(1)},${byId.ilo.y.toFixed(1)}`
        );
      }
    };

    const controller = mountPeru3DEngine(container, "lima", {
      onSelectPole: (poleId) => {
        setSelectedId(poleId);
      },
      onHoverChange: (info) => {
        if (tooltipRef.current && info) {
          tooltipRef.current.style.transform = `translate3d(${Math.round(info.x + 14)}px, ${Math.round(info.y - 14)}px, 0)`;
        }
        const nextKey = info ? `${info.departmentName}|${info.statusText}` : null;
        if (lastHoveredDeptRef.current !== nextKey) {
          lastHoveredDeptRef.current = nextKey;
          setHoveredDept(
            info
              ? { name: info.departmentName, status: info.statusText }
              : null
          );
        }
      },
      onProjectPins: applyProjectedPins,
    });

    if (!controller) {
      setWebglReady(false);
      return;
    }

    controllerRef.current = controller;
    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  const handleSelectPole = (poleId: string) => {
    setSelectedId(poleId);
    controllerRef.current?.setSelectedPole(poleId);
    const track = cityTrackRef.current;
    const btn = cityBtnRefs.current[poleId];
    if (track && btn && track.scrollWidth > track.clientWidth + 4) {
      const targetLeft =
        btn.offsetLeft - track.clientWidth * 0.5 + btn.clientWidth * 0.5;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  };

  const handleHoverPole = (poleId: string | null) => {
    setHoveredClusterPole(poleId);
    controllerRef.current?.setHoveredPole(poleId);
  };

  const selectCluster = (cluster: ClusterKey) => {
    handleSelectPole(CLUSTER_DEFAULT_POLE[cluster]);
  };

  const handleCalloutKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    cluster: ClusterKey
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectCluster(cluster);
    }
  };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") controllerRef.current?.resetCamera();
      }}
      className="relative overflow-hidden"
    >
      {/* Subtle Concentric Radial Waves on Pure White Ground */}
      <svg
        viewBox="0 0 1440 820"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-50"
      >
        {[150, 235, 320, 405, 490, 575, 660, 745].map((r) => (
          <circle
            key={r}
            cx="720"
            cy="395"
            r={r}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* =====================================================================
          ENLARGED FRAMELESS VERTICAL WHITE 3D PERU STAGE + CALLOUTS
          ===================================================================== */}
      <div
        ref={wrapperRef}
        className="relative z-10 mx-auto max-w-360 min-h-96 sm:min-h-124 lg:min-h-144 xl:min-h-196 flex items-center justify-center"
      >
        {/* Live-tracking Orthogonal Leader Lines on Wide Desktop */}
        {webglReady && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full z-10 hidden xl:block"
          >
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <polyline
                ref={lineSelvaMainRef}
                stroke={
                  visualCluster === "selva"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "selva" ? "2.2" : "1.25"}
                opacity={visualCluster === "selva" ? "0.95" : "0.4"}
              />
              <polyline
                ref={lineSelvaForkRef}
                stroke={
                  visualCluster === "selva"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "selva" ? "2.2" : "1.25"}
                opacity={visualCluster === "selva" ? "0.95" : "0.4"}
              />
              <polyline
                ref={lineLimaRef}
                stroke={
                  visualCluster === "lima"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "lima" ? "2.2" : "1.25"}
                opacity={visualCluster === "lima" ? "0.95" : "0.4"}
              />
              <polyline
                ref={lineArequipaRef}
                stroke={
                  visualCluster === "arequipa"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "arequipa" ? "2.2" : "1.25"}
                opacity={visualCluster === "arequipa" ? "0.95" : "0.4"}
              />
              <polyline
                ref={lineSierraRef}
                stroke={
                  visualCluster === "sierra-sur"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "sierra-sur" ? "2.2" : "1.25"}
                opacity={visualCluster === "sierra-sur" ? "0.95" : "0.4"}
              />
              <polyline
                ref={lineTerminalesRef}
                stroke={
                  visualCluster === "terminales-sur"
                    ? "var(--accent-energy)"
                    : "var(--muted-foreground)"
                }
                strokeWidth={visualCluster === "terminales-sur" ? "2.2" : "1.25"}
                opacity={visualCluster === "terminales-sur" ? "0.95" : "0.4"}
              />
            </g>
          </svg>
        )}

        {/* Enlarged Center Transparent Vertical 3D WebGL Peru Canvas */}
        <div className="relative w-full max-w-136 sm:max-w-156 lg:max-w-168 xl:max-w-184 h-96 sm:h-124 lg:h-144 xl:h-196 mx-auto">
          <div
            ref={stageRef}
            role="img"
            aria-label="Mapa 3D vertical en relieve blanco de las 25 regiones del Perú con rutas logísticas circulando entre las sedes y polos de TAGROUP S.A.C."
            className="absolute inset-0"
          />

          {webglReady ? (
            <>
              {/* Enlarged active city badge over the focused 3D pin */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
              >
                {POLES_3D.map((pole) => {
                  const isFocused = pole.id === visualPoleId;
                  return (
                    <span
                      key={pole.id}
                      ref={(el) => {
                        cityMicroTagRefs.current[pole.id] = el;
                      }}
                      className={cn(
                        "absolute top-0 left-0 rounded-full px-3 py-1 text-sm font-bold whitespace-nowrap transition-opacity duration-fast",
                        isFocused
                          ? "bg-surface-dark text-surface-dark-foreground shadow-sm"
                          : "hidden"
                      )}
                    >
                      {pole.label}
                    </span>
                  );
                })}
              </div>

              {/* Enlarged Floating Region Hover Tooltip */}
              <div
                ref={tooltipRef}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-0 left-0 z-30 rounded-xl bg-card border border-border px-3.5 py-2 shadow-md transition-opacity duration-fast",
                  hoveredDept ? "opacity-100" : "opacity-0"
                )}
              >
                {hoveredDept && (
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-foreground">
                      Región {hoveredDept.name}
                    </p>
                    <p className="text-xs text-accent-energy font-semibold">
                      {hoveredDept.status}
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-2">
              <GlobalOutlinedIcon
                className="size-10 text-accent-energy"
                aria-hidden="true"
              />
              <p className="text-base font-semibold text-foreground">
                Cobertura Nacional en 25 Regiones y 9 Polos Estratégicos
              </p>
            </div>
          )}

          {/* Discreet Reset 3D Angle Control (44x44 touch target) */}
          {webglReady && (
            <div className="absolute top-2 right-2 z-20">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Restablecer ángulo 3D vertical"
                onClick={() => controllerRef.current?.resetCamera()}
                className="size-11 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80 tg-pressable"
              >
                <ReloadOutlinedIcon className="size-4.5" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>

        {/* Left & Right Enlarged Frameless Clean Callouts on Wide Desktop (>= 1280px) */}
        <div
          ref={calloutSelvaRef}
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleHoverPole("pucallpa")}
          onMouseLeave={() => handleHoverPole(null)}
          onClick={() => selectCluster("selva")}
          onKeyDown={(e) => handleCalloutKeyDown(e, "selva")}
          className={cn(
            "hidden xl:block absolute left-0 top-20 w-84 rounded-2xl p-4 text-right cursor-pointer transition-colors duration-fast z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            visualCluster === "selva" ? "bg-muted/90" : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-center justify-end gap-2.5">
            <p className="text-base xl:text-lg font-bold text-accent-energy">
              Selva Norte y Central
            </p>
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-surface-dark text-primary shrink-0">
              <EnvironmentOutlinedIcon className="size-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-1 text-sm xl:text-base font-semibold text-foreground">
            Tarapoto y Pucallpa
          </p>
          <p className="text-sm text-muted-foreground">
            Corredor amazónico de combustibles
          </p>
        </div>

        <div
          ref={calloutLimaRef}
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleHoverPole("lima")}
          onMouseLeave={() => handleHoverPole(null)}
          onClick={() => selectCluster("lima")}
          onKeyDown={(e) => handleCalloutKeyDown(e, "lima")}
          className={cn(
            "hidden xl:block absolute left-0 top-74 w-84 rounded-2xl p-4 text-right cursor-pointer transition-colors duration-fast z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            visualCluster === "lima" ? "bg-muted/90" : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-center justify-end gap-2.5">
            <p className="text-base xl:text-lg font-bold text-accent-energy">
              Sede Lima (1,500 m²)
            </p>
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-surface-dark text-primary shrink-0">
              <BankOutlinedIcon className="size-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-1 text-sm xl:text-base text-foreground font-semibold leading-snug">
            Av. Nicolás Ayllón N° 4751, Ate
          </p>
          <p className="text-sm text-muted-foreground">
            Parqueo, capacitación y grifo propio
          </p>
        </div>

        <div
          ref={calloutArequipaRef}
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleHoverPole("arequipa")}
          onMouseLeave={() => handleHoverPole(null)}
          onClick={() => selectCluster("arequipa")}
          onKeyDown={(e) => handleCalloutKeyDown(e, "arequipa")}
          className={cn(
            "hidden xl:block absolute left-4 top-128 w-88 rounded-2xl p-4 text-right cursor-pointer transition-colors duration-fast z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            visualCluster === "arequipa" ? "bg-muted/90" : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-center justify-end gap-2.5">
            <p className="text-base xl:text-lg font-bold text-accent-energy">
              Sucursal Arequipa (1,200 m²)
            </p>
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-surface-dark text-primary shrink-0">
              <BankOutlinedIcon className="size-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-1 text-sm xl:text-base text-foreground font-semibold leading-snug">
            Av. Lima N° 503, Cerro Colorado
          </p>
          <p className="text-sm text-muted-foreground">
            Base Macro Sur con grifo propio
          </p>
        </div>

        <div
          ref={calloutSierraRef}
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleHoverPole("cusco")}
          onMouseLeave={() => handleHoverPole(null)}
          onClick={() => selectCluster("sierra-sur")}
          onKeyDown={(e) => handleCalloutKeyDown(e, "sierra-sur")}
          className={cn(
            "hidden xl:block absolute right-0 top-82 w-84 rounded-2xl p-4 text-left cursor-pointer transition-colors duration-fast z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            visualCluster === "sierra-sur" ? "bg-muted/90" : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-surface-dark text-primary shrink-0">
              <EnvironmentOutlinedIcon className="size-4" aria-hidden="true" />
            </span>
            <p className="text-base xl:text-lg font-bold text-accent-energy">
              Sierra Sur
            </p>
          </div>
          <p className="mt-1 text-sm xl:text-base font-semibold text-foreground">
            Cusco y Juliaca
          </p>
          <p className="text-sm text-muted-foreground">
            Corredor minero y altiplánico
          </p>
        </div>

        <div
          ref={calloutTerminalesRef}
          role="button"
          tabIndex={0}
          onMouseEnter={() => handleHoverPole("mollendo")}
          onMouseLeave={() => handleHoverPole(null)}
          onClick={() => selectCluster("terminales-sur")}
          onKeyDown={(e) => handleCalloutKeyDown(e, "terminales-sur")}
          className={cn(
            "hidden xl:block absolute right-0 top-130 w-84 rounded-2xl p-4 text-left cursor-pointer transition-colors duration-fast z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            visualCluster === "terminales-sur"
              ? "bg-muted/90"
              : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-surface-dark text-primary shrink-0">
              <EnvironmentOutlinedIcon className="size-4" aria-hidden="true" />
            </span>
            <p className="text-base xl:text-lg font-bold text-accent-energy">
              Terminales del Sur
            </p>
          </div>
          <p className="mt-1 text-sm xl:text-base font-semibold text-foreground">
            Mollendo, Ilo y Tacna
          </p>
          <p className="text-sm text-muted-foreground">
            Despacho desde terminales costeros
          </p>
        </div>
      </div>

      {/* =====================================================================
          ENLARGED BOTTOM 9-CITY BAR + BRIEF DESCRIPTION (NO REDUNDANT QUOTE CTA)
          ===================================================================== */}
      <div className="relative z-10 mx-auto max-w-340 mt-4 sm:mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4 sm:space-y-6">
        <div
          ref={cityTrackRef}
          className="flex flex-nowrap xl:flex-wrap gap-2 overflow-x-auto xl:overflow-visible tg-no-scrollbar tg-scroll-fade-x py-1 -mx-1 px-1 pr-6 xl:pr-1"
          role="group"
          aria-label="Ciudades de cobertura TAGROUP"
        >
          {COVERAGE_POLES.map((pole) => {
            const isSelected = pole.id === activePole.id;
            return (
              <Button
                key={pole.id}
                ref={(el) => {
                  cityBtnRefs.current[pole.id] = el;
                }}
                type="button"
                variant="outline"
                aria-pressed={isSelected}
                onMouseEnter={() => handleHoverPole(pole.id)}
                onMouseLeave={() => handleHoverPole(null)}
                onClick={() => handleSelectPole(pole.id)}
                className={cn(
                  "shrink-0 min-h-11 px-4 sm:px-6 text-sm sm:text-base rounded-full font-semibold tg-pressable",
                  isSelected
                    ? "bg-surface-dark text-surface-dark-foreground border-surface-dark hover:bg-surface-dark/90 hover:text-surface-dark-foreground"
                    : pole.isHeadquarters
                      ? "border-primary/80 text-foreground"
                      : "text-foreground"
                )}
              >
                {pole.name}
              </Button>
            );
          })}
        </div>

        <div
          key={activePole.id}
          className="pt-4 sm:pt-6 border-t border-border space-y-2 tg-panel-enter"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={activePole.isHeadquarters ? "success-light" : "default"}
              size="lg"
              className="text-sm px-3.5 py-1 font-semibold"
            >
              {activePole.isHeadquarters
                ? `Base Propia ${activePole.area}`
                : "Polo Operativo"}
            </Badge>
            <p className="text-xl sm:text-2xl font-bold text-foreground">
              {activePole.name}{" "}
              <span className="text-base sm:text-lg font-normal text-muted-foreground">
                ({activePole.region})
              </span>
            </p>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {activePole.role}
          </p>
        </div>
      </div>
    </div>
  );
}
