"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowRightOutlinedIcon,
  CloseOutlinedIcon,
  DownOutlinedIcon,
  MenuOutlinedIcon,
  PhoneOutlinedIcon,
} from "@/components/icons";
import { COMPANY_INFO, NAV_ITEMS, type NavItem } from "@/data/tagroup-home";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  onOpenQuote: (service?: string) => void;
  transparentAtTop?: boolean;
}

function stripHash(href: string): string {
  return href.split("#")[0] || "/";
}

function isNavItemActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/") {
    return pathname === "/";
  }
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
    return true;
  }
  if (item.children) {
    return item.children.some((sub) => {
      const base = stripHash(sub.href);
      return base !== "/" && pathname === base;
    });
  }
  return false;
}

function MobileNavDropdown({
  pathname,
  onClose,
  onOpenQuote,
}: {
  pathname: string;
  onClose: () => void;
  onOpenQuote: (service?: string) => void;
}) {
  const [expandedLabel, setExpandedLabel] = React.useState<string | null>(null);

  return (
    <nav
      id="mobile-nav-dropdown"
      aria-label="Menú móvil y tablet"
      className="xl:hidden border-t border-border bg-background shadow-md tg-panel-enter"
    >
      <ScrollArea className="max-h-[calc(100dvh-5rem)] sm:max-h-[calc(100dvh-6rem)] overscroll-contain">
        <div className="tg-container py-4 sm:py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-x-6 sm:gap-y-1.5 items-start">
        {NAV_ITEMS.map((item) => {
          const active = isNavItemActive(pathname, item);
          const hasChildren = Boolean(item.children?.length);

          if (hasChildren) {
            const isExpanded = expandedLabel === item.label;
            const panelId = `mobile-subnav-${item.label.toLowerCase()}`;
            return (
              <div key={item.label} className="flex flex-col">
                  <Button
                    type="button"
                    variant="ghost"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpandedLabel(isExpanded ? null : item.label)
                    }
                    className={cn(
                      "min-h-12 w-full justify-between rounded-lg px-3.5 text-base font-semibold",
                      active
                        ? "bg-accent text-foreground"
                        : "text-foreground hover:bg-accent"
                    )}
                  >
                    <span>{item.label}</span>
                    <DownOutlinedIcon
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-fast",
                        isExpanded && "rotate-180 text-accent-energy"
                      )}
                      aria-hidden="true"
                    />
                  </Button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      className="mt-1 ml-3 pl-3.5 border-l border-border flex flex-col gap-1 pb-2 tg-panel-enter"
                    >
                      {item.children?.map((sub) => {
                        const subBase = stripHash(sub.href);
                        const subActive =
                          pathname === subBase && !sub.href.includes("#");
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            aria-current={subActive ? "page" : undefined}
                            onClick={onClose}
                            className={cn(
                              "flex min-h-12 flex-col justify-center rounded-lg px-3 py-2 transition-colors",
                              subActive
                                ? "bg-accent text-foreground font-semibold"
                                : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                            )}
                          >
                            <span className="text-sm font-semibold text-foreground">
                              {sub.label}
                            </span>
                            <span className="text-xs text-muted-foreground leading-snug">
                              {sub.description}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onClose}
              className={cn(
                "flex min-h-12 items-center rounded-lg px-3.5 text-base font-semibold transition-colors",
                active
                  ? "bg-accent text-foreground"
                  : "text-foreground hover:bg-accent"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-t border-border pt-4">
        <Button
          type="button"
          onClick={() => {
            onClose();
            onOpenQuote("combustibles");
          }}
          className="w-full sm:w-auto sm:px-7 h-12 text-base font-semibold rounded-full tg-pressable"
        >
          Solicitar Cotización
        </Button>
        <a
          href={`tel:+${COMPANY_INFO.phoneRaw}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 px-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <PhoneOutlinedIcon
            className="size-4 text-accent-energy"
            aria-hidden="true"
          />
            <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
        </div>
      </ScrollArea>
    </nav>
  );
}

export function SiteHeader({
  onOpenQuote,
  transparentAtTop = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const triggerRefs = React.useRef<Record<string, HTMLButtonElement | null>>(
    {}
  );

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverlay = Boolean(transparentAtTop && !scrolled && !mobileOpen);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) {
          const trigger = triggerRefs.current[openDropdown];
          setOpenDropdown(null);
          trigger?.focus();
          return;
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openDropdown, mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "z-40 w-full transition-colors duration-base",
        transparentAtTop ? "fixed inset-x-0 top-0" : "sticky top-0",
        isOverlay
          ? "border-b border-transparent bg-transparent shadow-none"
          : scrolled
            ? "border-b border-border bg-background/95 backdrop-blur-md shadow-sm"
            : "border-b border-border/70 bg-background/95 backdrop-blur-md shadow-none"
      )}
    >
      <div className="tg-container flex h-20 sm:h-24 items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          aria-label="TAGROUP S.A.C. Inicio"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md shrink-0"
        >
          <Image
            src={
              isOverlay
                ? "/images/brand/logo-tagroup-darkbg-navbar-512.webp"
                : "/images/brand/logo-tagroup-navbar-512.webp"
            }
            alt="Logotipo oficial de TAGROUP S.A.C."
            width={74}
            height={68}
            priority
            className="h-12 sm:h-14 xl:h-15 w-auto object-contain"
          />
          <div className="hidden sm:flex xl:hidden 2xl:flex flex-col leading-tight">
            <span
              className={cn(
                "text-lg 2xl:text-xl font-bold tracking-tight transition-colors duration-base",
                isOverlay ? "text-surface-dark-foreground" : "text-foreground"
              )}
            >
              {COMPANY_INFO.name}
            </span>
            <span
              className={cn(
                "text-xs 2xl:text-sm transition-colors duration-base",
                isOverlay ? "text-surface-dark-muted" : "text-muted-foreground"
              )}
            >
              Transporte y Logística
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation: Inicio | Nosotros ▾ | Servicios ▾ | Noticias | Portal del Empleo | Contáctenos */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center gap-1 2xl:gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(pathname, item);
            const hasChildren = Boolean(item.children?.length);

            if (hasChildren) {
              const isOpen = openDropdown === item.label;
              const panelId = `desktop-subnav-${item.label.toLowerCase()}`;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <Button
                    ref={(el) => {
                      triggerRefs.current[item.label] = el;
                    }}
                    type="button"
                    variant="ghost"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={cn(
                      "h-12 px-2 xl:px-4 text-base xl:text-lg font-semibold whitespace-nowrap transition-colors",
                      isOverlay
                        ? cn(
                            "text-surface-dark-foreground hover:bg-surface-dark/45 hover:text-primary",
                            isActive && "bg-surface-dark/45 text-primary"
                          )
                        : cn(
                            "text-foreground hover:text-accent-energy",
                            isActive && "bg-accent text-foreground"
                          )
                    )}
                  >
                    <span>{item.label}</span>
                    <DownOutlinedIcon
                      className={cn(
                        "ml-1.5 size-3.5 transition-transform duration-fast",
                        isOverlay
                          ? cn(
                              "text-surface-dark-muted",
                              isOpen && "rotate-180 text-primary"
                            )
                          : cn(
                              "text-muted-foreground",
                              isOpen && "rotate-180 text-accent-energy"
                            )
                      )}
                      aria-hidden="true"
                    />
                  </Button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="absolute left-0 top-full pt-2 z-50 w-96"
                    >
                      <div className="rounded-2xl border border-border bg-card p-2.5 shadow-lg space-y-1 tg-panel-enter">
                        {item.children?.map((sub) => {
                          const subBase = stripHash(sub.href);
                          const subActive =
                            pathname === subBase && !sub.href.includes("#");
                          return (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              aria-current={subActive ? "page" : undefined}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                "group flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                subActive ? "bg-accent" : "hover:bg-accent"
                              )}
                            >
                              <div className="space-y-1">
                                <p className="text-base leading-6 font-semibold text-foreground group-hover:text-accent-energy transition-colors">
                                  {sub.label}
                                </p>
                                <p className="text-sm text-muted-foreground leading-snug">
                                  {sub.description}
                                </p>
                              </div>
                              <span className="inline-flex h-6 items-center shrink-0 text-muted-foreground opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-hover:text-accent-energy">
                                <ArrowRightOutlinedIcon
                                  className="size-4"
                                  aria-hidden="true"
                                />
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-12 items-center rounded-md px-2 xl:px-4 text-base xl:text-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isOverlay
                    ? isActive
                      ? "bg-surface-dark/45 text-primary"
                      : "text-surface-dark-foreground hover:bg-surface-dark/45 hover:text-primary"
                    : isActive
                      ? "bg-accent text-foreground"
                      : "text-foreground hover:bg-accent hover:text-accent-energy"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary Amber Action + Mobile/Tablet Icon-Only Menu Trigger (44px+ touch target) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {!isOverlay && !mobileOpen && (
            <Button
              type="button"
              onClick={() => onOpenQuote("combustibles")}
              className="sm:hidden h-11 rounded-full px-4 text-xs font-bold whitespace-nowrap tg-pressable"
            >
              Cotizar
            </Button>
          )}

          <Button
            type="button"
            onClick={() => onOpenQuote("combustibles")}
            className="hidden sm:inline-flex h-12 text-base font-semibold rounded-full px-6 whitespace-nowrap tg-pressable"
          >
            Solicitar Cotización
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={
              mobileOpen
                ? "Cerrar menú de navegación"
                : "Abrir menú de navegación"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dropdown"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "xl:hidden relative size-11 tg-pressable",
              isOverlay &&
                "text-surface-dark-foreground hover:bg-surface-dark/45 hover:text-surface-dark-foreground"
            )}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center justify-center"
                >
                  <CloseOutlinedIcon className="size-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center justify-center"
                >
                  <MenuOutlinedIcon className="size-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <MobileNavDropdown
          pathname={pathname}
          onClose={() => setMobileOpen(false)}
          onOpenQuote={onOpenQuote}
        />
      )}
    </header>
  );
}
