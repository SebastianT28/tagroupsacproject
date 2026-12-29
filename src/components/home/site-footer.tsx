"use client";

import Image from "next/image";
import Link from "next/link";
import {
  LinkedinOutlinedIcon,
  MailOutlinedIcon,
  PhoneOutlinedIcon,
  WhatsAppOutlinedIcon,
} from "@/components/icons";
import { COMPANY_INFO, COVERAGE_POLES } from "@/data/tagroup-home";
import type { CorporateLegalTab } from "./corporate-legal-modal";
import { TriMarker } from "./section-decor";

interface SiteFooterProps {
  onOpenQuote?: (service?: string) => void;
  onOpenLegal?: (tab: CorporateLegalTab) => void;
}

const FOOTER_LEFT_LINKS = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Certificaciones", href: "/nosotros/certificaciones" },
  { label: "Noticias", href: "/noticias" },
] as const;

const FOOTER_RIGHT_LINKS = [
  { label: "Portal del Empleo", href: "/portal-del-empleo" },
  { label: "Seguridad HSEQ", href: "/seguridad-hseq" },
  { label: "Contáctenos", href: "/contactenos" },
] as const;

/**
 * Clean 3-column corporate footer replicating the reference disposition & copy
 * (Brand + Sedes | Nuestros sitios | Síguenos + centered copyright) on TAGROUP's
 * deep dark blue surface (`bg-surface-dark`) with enlarged readable typography.
 */
export function SiteFooter(_props: SiteFooterProps) {
  const sedeArequipa = COVERAGE_POLES.find((p) => p.id === "arequipa");
  const sedeLima = COVERAGE_POLES.find((p) => p.id === "lima");
  const orderedHeadquarters = [
    sedeArequipa && {
      id: sedeArequipa.id,
      title: "Sede Arequipa:",
      address: "Av. Lima N° 503, Semi-Rural Pachacútec, Cerro Colorado",
    },
    sedeLima && {
      id: sedeLima.id,
      title: "Sede Lima:",
      address: "Av. Nicolás Ayllón N° 4751, Lte. 5A, Urb. Fundo Pariachi, Ate",
    },
  ].filter(Boolean) as { id: string; title: string; address: string }[];

  return (
    <footer className="bg-surface-dark text-surface-dark-foreground border-t border-surface-dark-border">
      <div className="tg-container pt-16 pb-18 sm:pt-20 sm:pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Column 1: Brand Lockup + Corporate Line + Both Headquarters */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Image
                src="/images/brand/logo-tagroup-darkbg-navbar-512.webp"
                alt="Logotipo oficial TAGROUP S.A.C."
                width={84}
                height={78}
                loading="eager"
                className="h-16 sm:h-18 w-auto object-contain"
              />
              <div>
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-surface-dark-foreground">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-sm font-medium text-surface-dark-muted">
                  Transporte y Logística
                </p>
              </div>
            </Link>

            <div className="space-y-4 text-base xl:text-lg text-surface-dark-muted">
              <p className="flex items-start gap-3">
                <TriMarker className="mt-2 size-3 text-primary" />
                <span>
                  {COMPANY_INFO.name}, {COMPANY_INFO.slogan}
                </span>
              </p>

              {orderedHeadquarters.map((hq) => (
                <div key={hq.id} className="flex items-start gap-3">
                  <TriMarker className="mt-2 size-3 text-primary" />
                  <div className="space-y-0.5">
                    <p className="font-bold text-surface-dark-foreground">
                      {hq.title}
                    </p>
                    <p className="leading-relaxed text-surface-dark-muted">
                      {hq.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Nuestros sitios (Only Essential Site Options in Clean 2-Column List) */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="flex items-start gap-3 text-xl sm:text-2xl leading-8 font-bold text-surface-dark-foreground">
              <TriMarker className="my-2 size-3.5 text-primary" />
              <span>Nuestros sitios</span>
            </h3>

            <div className="grid grid-cols-2 gap-x-6 xl:gap-x-10 text-base xl:text-lg text-surface-dark-muted">
              <div className="flex flex-col items-start gap-1">
                {FOOTER_LEFT_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="inline-flex min-h-11 items-center hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col items-start gap-1">
                {FOOTER_RIGHT_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="inline-flex min-h-11 items-center hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Síguenos + Invitation Copy + Circular Icon Row */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="flex items-start gap-3 text-xl sm:text-2xl leading-8 font-bold text-surface-dark-foreground">
              <TriMarker className="my-2 size-3.5 text-primary" />
              <span>Síguenos</span>
            </h3>

            <p className="text-base xl:text-lg text-surface-dark-muted leading-relaxed max-w-md">
              ¡Únete a nosotros en redes o contáctanos para obtener más información!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=TAGROUP%20S.A.C."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver presencia de TAGROUP S.A.C. en LinkedIn"
                className="inline-flex size-12 items-center justify-center rounded-full bg-surface-dark-elevated border border-surface-dark-border text-surface-dark-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors tg-pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LinkedinOutlinedIcon className="size-5" aria-hidden="true" />
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribir por WhatsApp a TAGROUP S.A.C. (+51 959 652 955)"
                className="inline-flex size-12 items-center justify-center rounded-full bg-surface-dark-elevated border border-surface-dark-border text-surface-dark-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors tg-pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <WhatsAppOutlinedIcon className="size-5" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${COMPANY_INFO.emails[0]}`}
                aria-label="Enviar correo a gerencia@tagroup.pe"
                className="inline-flex size-12 items-center justify-center rounded-full bg-surface-dark-elevated border border-surface-dark-border text-surface-dark-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors tg-pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MailOutlinedIcon className="size-5" aria-hidden="true" />
              </a>

              <a
                href={`tel:+${COMPANY_INFO.phoneRaw}`}
                aria-label="Llamar a TAGROUP S.A.C. (+51 959 652 955)"
                className="inline-flex size-12 items-center justify-center rounded-full bg-surface-dark-elevated border border-surface-dark-border text-surface-dark-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors tg-pressable focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PhoneOutlinedIcon className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Centered Copyright Line (matching reference footer) */}
        <div className="mt-14 pt-6 text-center">
          <p className="text-sm sm:text-base font-semibold text-surface-dark-muted">
            © 2026 {COMPANY_INFO.name} | Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
