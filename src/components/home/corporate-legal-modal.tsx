"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  BookOutlinedIcon,
  CheckCircleOutlinedIcon,
  LockOutlinedIcon,
  MailOutlinedIcon,
  SafetyCertificateOutlinedIcon,
} from "@/components/icons";
import { COMPANY_INFO, COVERAGE_POLES, HODELPE_DATA } from "@/data/tagroup-home";

export type CorporateLegalTab = "compliance" | "reclamaciones" | "privacidad";

interface CorporateLegalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab: CorporateLegalTab;
  onTabChange: (tab: CorporateLegalTab) => void;
}

interface ClaimFormState {
  recordType: "reclamo" | "queja";
  fullName: string;
  documentId: string;
  phone: string;
  email: string;
  detail: string;
}

interface ComplianceReportState {
  sender: string;
  contact: string;
  message: string;
}

const INITIAL_CLAIM: ClaimFormState = {
  recordType: "reclamo",
  fullName: "",
  documentId: "",
  phone: "",
  email: "",
  detail: "",
};

const INITIAL_COMPLIANCE: ComplianceReportState = {
  sender: "",
  contact: "",
  message: "",
};

const TAB_META: Record<
  CorporateLegalTab,
  { title: string; description: string }
> = {
  compliance: {
    title: "Canal de Integridad y Prevención LAFT",
    description:
      "Ética empresarial y prevención de lavado de activos verificados al 100/100.",
  },
  reclamaciones: {
    title: "Libro de Reclamaciones Virtual",
    description: "Hoja oficial conforme a la Ley N° 29571.",
  },
  privacidad: {
    title: "Política de Privacidad y Datos Personales",
    description: "Tratamiento confidencial conforme a la Ley N° 29733.",
  },
};

function ComplianceTabPanel({
  report,
  setReport,
  reportError,
  setReportError,
  reportSent,
  setReportSent,
  onClose,
}: {
  report: ComplianceReportState;
  setReport: React.Dispatch<React.SetStateAction<ComplianceReportState>>;
  reportError: string | null;
  setReportError: React.Dispatch<React.SetStateAction<string | null>>;
  reportSent: boolean;
  setReportSent: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
}) {
  const complianceMailtoUrl = React.useMemo(() => {
    const subject = `Canal de Integridad y LAFT - ${COMPANY_INFO.name}`;
    const body = [
      report.sender ? `Remitente: ${report.sender}` : "Remitente: Confidencial",
      `Contacto: ${report.contact}`,
      `Comunicación: ${report.message}`,
    ].join("\n");
    return `mailto:${COMPANY_INFO.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [report]);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!report.contact.trim() || !report.message.trim()) {
      setReportError("Indica un medio de contacto y el detalle de la comunicación.");
      return;
    }
    setReportError(null);
    setReportSent(true);
  };

  return (
    <div className="space-y-5 tg-panel-enter">
      <div className="rounded-xl bg-status-verified-bg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-card text-status-verified">
            <SafetyCertificateOutlinedIcon className="size-5" aria-hidden="true" />
          </span>
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-foreground">
              Certificado HODELPE {HODELPE_DATA.code}
            </p>
            <p className="text-xs text-muted-foreground">
              Puntaje máximo en Compliance y Prevención LAFT ({HODELPE_DATA.clientRequest}).
            </p>
          </div>
        </div>
        <Badge variant="success-light" size="lg" className="font-semibold">
          100 / 100 Verificado
        </Badge>
      </div>

      <div className="rounded-xl bg-muted p-4 space-y-2.5 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">
          Compromisos de integridad operativa
        </p>
        <ul className="space-y-2">
          <li className="flex items-center gap-2.5">
            <CheckCircleOutlinedIcon
              className="size-4 shrink-0 text-status-verified"
              aria-hidden="true"
            />
            <span>
              Tolerancia cero frente a soborno, corrupción y lavado de activos (LAFT).
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircleOutlinedIcon
              className="size-4 shrink-0 text-status-verified"
              aria-hidden="true"
            />
            <span>
              Trazabilidad documental, monitoreo 24/7 y debida diligencia verificada.
            </span>
          </li>
        </ul>
      </div>

      {reportSent ? (
        <div className="rounded-xl bg-muted p-5 space-y-4 tg-panel-enter">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-status-verified-bg text-status-verified">
              <CheckCircleOutlinedIcon className="size-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-base font-bold text-foreground">
                Comunicación registrada en el Canal de Integridad
              </p>
              <p className="text-sm text-muted-foreground">
                Remite el respaldo directo a Gerencia General ({COMPANY_INFO.emails[0]}).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setReportSent(false);
                setReport(INITIAL_COMPLIANCE);
              }}
              className="h-11 rounded-full px-5 tg-pressable"
            >
              Nueva consulta
            </Button>
            <Button
              variant="outline"
              asChild
              className="h-11 rounded-full px-5 tg-pressable"
            >
              <a href={complianceMailtoUrl}>
                <MailOutlinedIcon className="mr-2 size-4" aria-hidden="true" />
                Enviar a Gerencia
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReportSubmit} className="space-y-3.5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div className="space-y-1.5">
              <Label htmlFor="compliance-sender">Nombre o empresa (opcional)</Label>
              <Input
                id="compliance-sender"
                placeholder="Confidencial si lo prefieres"
                className="h-11 text-base sm:text-sm"
                value={report.sender}
                onChange={(e) => {
                  setReport((p) => ({ ...p, sender: e.target.value }));
                  if (reportError) setReportError(null);
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="compliance-contact">Correo o teléfono *</Label>
              <Input
                id="compliance-contact"
                required
                placeholder="correo@empresa.pe o 9XX XXX XXX"
                className="h-11 text-base sm:text-sm"
                value={report.contact}
                onChange={(e) => {
                  setReport((p) => ({ ...p, contact: e.target.value }));
                  if (reportError) setReportError(null);
                }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="compliance-message">
              Consulta LAFT o reporte ético *
            </Label>
            <Textarea
              id="compliance-message"
              rows={3}
              placeholder="Describe tu solicitud de homologación o reporte confidencial."
              className="text-base sm:text-sm"
              value={report.message}
              onChange={(e) => {
                setReport((p) => ({ ...p, message: e.target.value }));
                if (reportError) setReportError(null);
              }}
            />
          </div>

          {reportError && (
            <p
              role="alert"
              className="text-sm font-medium text-destructive tg-panel-enter"
            >
              {reportError}
            </p>
          )}

          <DialogFooter className="gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-11 rounded-full px-5 tg-pressable"
            >
              Cerrar
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-full px-6 font-semibold tg-pressable"
            >
              Registrar comunicación
            </Button>
          </DialogFooter>
        </form>
      )}
    </div>
  );
}

function ReclamacionesTabPanel({
  claim,
  setClaim,
  claimError,
  setClaimError,
  claimCode,
  setClaimCode,
  address,
  onClose,
}: {
  claim: ClaimFormState;
  setClaim: React.Dispatch<React.SetStateAction<ClaimFormState>>;
  claimError: string | null;
  setClaimError: React.Dispatch<React.SetStateAction<string | null>>;
  claimCode: string | null;
  setClaimCode: React.Dispatch<React.SetStateAction<string | null>>;
  address: string;
  onClose: () => void;
}) {
  const claimMailtoUrl = React.useMemo(() => {
    const subject = `${claim.recordType === "reclamo" ? "Reclamo" : "Queja"} ${claimCode ?? ""} - ${COMPANY_INFO.name}`;
    const body = [
      `Código: ${claimCode ?? "Pendiente"}`,
      `Tipo: ${claim.recordType.toUpperCase()}`,
      `Solicitante: ${claim.fullName}`,
      `DNI/RUC: ${claim.documentId}`,
      `Teléfono: ${claim.phone}`,
      `Correo: ${claim.email}`,
      `Detalle: ${claim.detail}`,
    ].join("\n");
    return `mailto:${COMPANY_INFO.emails[1]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [claim, claimCode]);

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !claim.fullName.trim() ||
      !claim.documentId.trim() ||
      !claim.phone.trim() ||
      !claim.email.trim() ||
      !claim.detail.trim()
    ) {
      setClaimError(
        "Completa todos los campos obligatorios para registrar la hoja oficial."
      );
      return;
    }
    if (claim.documentId.trim().length < 8) {
      setClaimError("Ingresa un DNI (8 dígitos) o RUC (11 dígitos) válido.");
      return;
    }
    setClaimError(null);
    const stamp = String(Date.now()).slice(-6);
    setClaimCode(`LR-2026-${stamp}`);
  };

  return (
    <div className="space-y-4 tg-panel-enter">
      <div className="rounded-xl bg-muted p-4 flex items-center gap-3 text-xs sm:text-sm text-muted-foreground">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-accent-energy">
          <BookOutlinedIcon className="size-4" aria-hidden="true" />
        </span>
        <div className="space-y-0.5">
          <p className="font-bold text-foreground">
            {COMPANY_INFO.name} (RUC {COMPANY_INFO.ruc})
          </p>
          <p>{address}</p>
        </div>
      </div>

      {claimCode ? (
        <div className="rounded-xl bg-muted p-5 space-y-4 tg-panel-enter">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-status-verified-bg text-status-verified">
              <CheckCircleOutlinedIcon className="size-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-base font-bold text-foreground">
                Hoja registrada con código {claimCode}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Recibimos tu {claim.recordType} a nombre de {claim.fullName}. Respuesta
                máxima en 15 días hábiles conforme a ley.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setClaimCode(null);
                setClaim(INITIAL_CLAIM);
              }}
              className="h-11 rounded-full px-5 tg-pressable"
            >
              Nuevo registro
            </Button>
            <Button
              variant="outline"
              asChild
              className="h-11 rounded-full px-5 tg-pressable"
            >
              <a href={claimMailtoUrl}>
                <MailOutlinedIcon className="mr-2 size-4" aria-hidden="true" />
                Enviar constancia
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleClaimSubmit} className="space-y-3.5" noValidate>
          <div className="space-y-1.5">
            <Label>Tipo de solicitud *</Label>
            <ToggleGroup
              multiple={false}
              value={[claim.recordType]}
              onValueChange={(vals) => {
                const v = vals[0] as "reclamo" | "queja" | undefined;
                if (v) setClaim((p) => ({ ...p, recordType: v }));
              }}
              className="grid grid-cols-2 w-full rounded-xl bg-muted p-1"
            >
              <ToggleGroupItem
                value="reclamo"
                className="w-full min-h-11 sm:min-h-9 rounded-lg py-2 text-xs font-semibold"
              >
                Reclamo (Servicio)
              </ToggleGroupItem>
              <ToggleGroupItem
                value="queja"
                className="w-full min-h-11 sm:min-h-9 rounded-lg py-2 text-xs font-semibold"
              >
                Queja (Atención)
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div className="space-y-1.5">
              <Label htmlFor="claim-name">Nombre o Razón Social *</Label>
              <Input
                id="claim-name"
                required
                placeholder="Solicitante o empresa"
                className="h-11 text-base sm:text-sm"
                value={claim.fullName}
                onChange={(e) => {
                  setClaim((p) => ({ ...p, fullName: e.target.value }));
                  if (claimError) setClaimError(null);
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="claim-doc">DNI o RUC *</Label>
              <Input
                id="claim-doc"
                required
                inputMode="numeric"
                maxLength={11}
                placeholder="8 u 11 dígitos"
                className="h-11 text-base sm:text-sm tabular-nums"
                value={claim.documentId}
                onChange={(e) => {
                  setClaim((p) => ({
                    ...p,
                    documentId: e.target.value.replace(/\D/g, "").slice(0, 11),
                  }));
                  if (claimError) setClaimError(null);
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
            <div className="space-y-1.5">
              <Label htmlFor="claim-phone">Teléfono *</Label>
              <Input
                id="claim-phone"
                type="tel"
                required
                placeholder="9XX XXX XXX"
                className="h-11 text-base sm:text-sm tabular-nums"
                value={claim.phone}
                onChange={(e) => {
                  setClaim((p) => ({ ...p, phone: e.target.value }));
                  if (claimError) setClaimError(null);
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="claim-email">Correo *</Label>
              <Input
                id="claim-email"
                type="email"
                required
                placeholder="contacto@empresa.pe"
                className="h-11 text-base sm:text-sm"
                value={claim.email}
                onChange={(e) => {
                  setClaim((p) => ({ ...p, email: e.target.value }));
                  if (claimError) setClaimError(null);
                }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="claim-detail">Detalle y pedido *</Label>
            <Textarea
              id="claim-detail"
              rows={3}
              placeholder="Describe el hecho y la solución solicitada."
              className="text-base sm:text-sm"
              value={claim.detail}
              onChange={(e) => {
                setClaim((p) => ({ ...p, detail: e.target.value }));
                if (claimError) setClaimError(null);
              }}
            />
          </div>

          {claimError && (
            <p
              role="alert"
              className="text-sm font-medium text-destructive tg-panel-enter"
            >
              {claimError}
            </p>
          )}

          <DialogFooter className="gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-11 rounded-full px-5 tg-pressable"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-full px-6 font-semibold tg-pressable"
            >
              Registrar hoja oficial
            </Button>
          </DialogFooter>
        </form>
      )}
    </div>
  );
}

function PrivacidadTabPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-4 tg-panel-enter">
      <div className="rounded-xl bg-muted p-5 space-y-4 text-sm text-muted-foreground leading-relaxed">
        <div className="flex items-center gap-2.5 text-foreground font-bold">
          <LockOutlinedIcon className="size-4 text-accent-energy" aria-hidden="true" />
          <span>Protección de Datos Personales (Ley N° 29733)</span>
        </div>

        <div className="space-y-1">
          <p className="font-semibold text-foreground">1. Finalidad del tratamiento</p>
          <p>
            Los datos suministrados en cotizaciones, homologaciones y convocatorias
            MATPEL son tratados por {COMPANY_INFO.name} (RUC {COMPANY_INFO.ruc})
            únicamente para propuestas comerciales B2B y selección operativa.
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-semibold text-foreground">
            2. Confidencialidad y resguardo
          </p>
          <p>
            Aplicamos controles de reserva corporativa y no comercializamos ni cedemos
            datos personales a terceros ajenos al servicio contratado o mandato legal.
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-semibold text-foreground">3. Derechos ARCO</p>
          <p>
            Solicita acceso, rectificación, cancelación u oposición escribiendo a{" "}
            <a
              href={`mailto:${COMPANY_INFO.emails[1]}`}
              className="font-semibold text-foreground underline underline-offset-4 hover:text-accent-energy"
            >
              {COMPANY_INFO.emails[1]}
            </a>
            .
          </p>
        </div>
      </div>

      <DialogFooter>
        <Button
          type="button"
          onClick={onClose}
          className="h-11 rounded-full px-6 font-semibold tg-pressable"
        >
          Entendido
        </Button>
      </DialogFooter>
    </div>
  );
}

export function CorporateLegalModal({
  open,
  onOpenChange,
  activeTab,
  onTabChange,
}: CorporateLegalModalProps) {
  const [claim, setClaim] = React.useState<ClaimFormState>(INITIAL_CLAIM);
  const [claimError, setClaimError] = React.useState<string | null>(null);
  const [claimCode, setClaimCode] = React.useState<string | null>(null);

  const [report, setReport] =
    React.useState<ComplianceReportState>(INITIAL_COMPLIANCE);
  const [reportError, setReportError] = React.useState<string | null>(null);
  const [reportSent, setReportSent] = React.useState(false);

  const limaHq = COVERAGE_POLES.find((p) => p.id === "lima");
  const meta = TAB_META[activeTab];

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setClaimError(null);
        setReportError(null);
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl p-0 gap-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-border sm:hidden"
        />
        <ScrollArea className="max-h-[88dvh] overscroll-contain">
          <div className="px-5 pt-3 pb-6 sm:p-6 space-y-5">
            <DialogHeader className="space-y-1.5 pr-10 text-left">
              <DialogTitle className="text-xl font-bold text-foreground">
                {meta.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {meta.description}
              </DialogDescription>
            </DialogHeader>

            <ToggleGroup
              multiple={false}
              value={[activeTab]}
              onValueChange={(vals) => {
                const next = vals[0] as CorporateLegalTab | undefined;
                if (next) onTabChange(next);
              }}
              aria-label="Secciones de cumplimiento y atención legal"
              className="grid grid-cols-1 sm:grid-cols-3 w-full rounded-xl bg-muted p-1"
            >
              <ToggleGroupItem
                value="compliance"
                className="w-full min-h-11 sm:min-h-9 rounded-lg py-2 text-xs font-semibold"
              >
                Integridad y LAFT
              </ToggleGroupItem>
              <ToggleGroupItem
                value="reclamaciones"
                className="w-full min-h-11 sm:min-h-9 rounded-lg py-2 text-xs font-semibold"
              >
                Libro de Reclamaciones
              </ToggleGroupItem>
              <ToggleGroupItem
                value="privacidad"
                className="w-full min-h-11 sm:min-h-9 rounded-lg py-2 text-xs font-semibold"
              >
                Privacidad
              </ToggleGroupItem>
            </ToggleGroup>

            {activeTab === "compliance" && (
              <ComplianceTabPanel
                report={report}
                setReport={setReport}
                reportError={reportError}
                setReportError={setReportError}
                reportSent={reportSent}
                setReportSent={setReportSent}
                onClose={() => handleClose(false)}
              />
            )}

            {activeTab === "reclamaciones" && (
              <ReclamacionesTabPanel
                claim={claim}
                setClaim={setClaim}
                claimError={claimError}
                setClaimError={setClaimError}
                claimCode={claimCode}
                setClaimCode={setClaimCode}
                address={
                  limaHq?.address ??
                  "Av. Nicolás Ayllón N° 4751, Lte. 5A, Urb. Fundo Pariachi, Ate, Lima"
                }
                onClose={() => handleClose(false)}
              />
            )}

            {activeTab === "privacidad" && (
              <PrivacidadTabPanel onClose={() => handleClose(false)} />
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
