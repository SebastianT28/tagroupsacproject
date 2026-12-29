"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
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
  CheckCircleOutlinedIcon,
  WhatsAppOutlinedIcon,
} from "@/components/icons";
import { COMPANY_INFO } from "@/data/tagroup-home";

interface QuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  defaultRoute?: string;
}

interface QuoteFormState {
  company: string;
  ruc: string;
  contactName: string;
  phone: string;
  email: string;
  service: string;
  route: string;
  details: string;
}

type SubmitStatus = "idle" | "sending" | "sent" | "failed";

const INITIAL_STATE: QuoteFormState = {
  company: "",
  ruc: "",
  contactName: "",
  phone: "",
  email: "",
  service: "combustibles",
  route: "",
  details: "",
};

function QuoteConfirmationPanel({
  form,
  onEdit,
  onClose,
}: {
  form: QuoteFormState;
  onEdit: () => void;
  onClose: () => void;
}) {
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  React.useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const serviceLabel =
    form.service === "carga-pesada"
      ? "Transporte Logístico de Carga Pesada"
      : "Transporte de Combustibles Líquidos";

  return (
    <div className="py-2 space-y-5 tg-panel-enter">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-status-verified-bg text-status-verified">
          <CheckCircleOutlinedIcon className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <DialogTitle
            ref={headingRef}
            tabIndex={-1}
            className="rounded-sm text-xl font-bold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Solicitud enviada al correo corporativo
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
            Gracias, {form.contactName}. Remitimos los datos de {form.company} para{" "}
            {serviceLabel}
            {form.route ? ` (${form.route})` : ""} a nuestro equipo comercial (
            {COMPANY_INFO.emails[0]}).
          </DialogDescription>
        </div>
      </div>

      <div className="rounded-xl bg-muted p-4 text-sm text-muted-foreground space-y-1.5">
        <p className="font-semibold text-foreground">
          ¿Deseas atención inmediata por WhatsApp?
        </p>
        <p>
          Comunícate directo con operaciones al {COMPANY_INFO.phoneDisplay} usando el
          botón de abajo.
        </p>
      </div>

      <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            type="button"
            onClick={onEdit}
            className="h-11 rounded-full px-4 text-xs font-semibold tg-pressable"
          >
            Editar datos
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={onClose}
            className="h-11 rounded-full px-5 tg-pressable"
          >
            Cerrar
          </Button>
        </div>

        <Button
          asChild
          className="h-11 rounded-full px-6 font-semibold bg-status-verified text-success-foreground hover:bg-status-verified/90 border-transparent tg-pressable"
        >
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppOutlinedIcon className="mr-2 size-4" aria-hidden="true" />
            <span>Escribir por WhatsApp</span>
          </a>
        </Button>
      </DialogFooter>
    </div>
  );
}

export function QuoteModal({
  open,
  onOpenChange,
  defaultService = "combustibles",
  defaultRoute = "",
}: QuoteModalProps) {
  const [form, setForm] = React.useState<QuoteFormState>({
    ...INITIAL_STATE,
    service: defaultService,
    route: defaultRoute,
  });
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setForm((prev) => ({
        ...prev,
        service: defaultService,
        route: defaultRoute || prev.route,
      }));
      setError(null);
    }
  }, [open, defaultService, defaultRoute]);

  const updateField = <K extends keyof QuoteFormState>(
    field: K,
    value: QuoteFormState[K]
  ) => {
    if (status === "sending") return;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
    if (status === "failed") setStatus("idle");
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setStatus("idle");
        setError(null);
      }, 200);
    }
  };

  const submitQuote = async () => {
    if (status === "sending") return;

    const cleanCompany = form.company.trim();
    const cleanRuc = form.ruc.trim();
    const cleanName = form.contactName.trim();
    const cleanPhone = form.phone.trim();

    if (!cleanCompany || !cleanName || !cleanPhone) {
      setError("Completa los campos obligatorios de empresa, contacto y teléfono.");
      return;
    }
    if (cleanRuc && !/^\d{11}$/.test(cleanRuc)) {
      setError(
        "El RUC debe contener 11 dígitos numéricos (o déjalo vacío si es opcional)."
      );
      return;
    }

    setError(null);
    setStatus("sending");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: cleanCompany,
          ruc: cleanRuc,
          contactName: cleanName,
          phone: cleanPhone,
          email: form.email.trim(),
          service: form.service,
          route: form.route.trim(),
          details: form.details.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("failed");
        setError(
          data.error ||
            "No pudimos procesar el envío automático. Intenta nuevamente o contáctanos por WhatsApp."
        );
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("failed");
      setError(
        "Error de conexión al enviar la solicitud. Tus datos siguen guardados; intenta de nuevo o usa WhatsApp."
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuote();
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      void submitQuote();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl p-0 gap-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-border sm:hidden"
        />
        <ScrollArea className="max-h-[88dvh] overscroll-contain">
          <div className="px-5 pt-3 pb-6 sm:p-6">
            {status === "sent" ? (
              <QuoteConfirmationPanel
                form={form}
                onEdit={() => setStatus("idle")}
                onClose={() => handleClose(false)}
              />
            ) : (
              <>
                <DialogHeader className="pr-10 text-left">
                  <DialogTitle className="text-xl font-bold text-foreground">
                    Solicitar Cotización Rápida
                  </DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    Completa tus datos para enviar la solicitud directo a nuestro correo
                    corporativo o comunícate al instante por WhatsApp.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 pt-3" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-company">Empresa o Razón Social *</Label>
                      <Input
                        id="quote-company"
                        name="company"
                        required
                        placeholder="Ej. Minera o Distribuidora S.A.C."
                        className="h-11 text-base sm:text-sm"
                        value={form.company}
                        onChange={(e) => updateField("company", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-ruc">RUC (opcional)</Label>
                      <Input
                        id="quote-ruc"
                        name="ruc"
                        inputMode="numeric"
                        maxLength={11}
                        placeholder="20XXXXXXXXX"
                        className="h-11 text-base sm:text-sm tabular-nums"
                        value={form.ruc}
                        onChange={(e) => updateField("ruc", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-name">Nombre y cargo *</Label>
                      <Input
                        id="quote-name"
                        name="contactName"
                        required
                        placeholder="Ej. Carlos Mendoza, Jefe de Logística"
                        className="h-11 text-base sm:text-sm"
                        value={form.contactName}
                        onChange={(e) => updateField("contactName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-phone">Teléfono o WhatsApp *</Label>
                      <Input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="9XX XXX XXX"
                        className="h-11 text-base sm:text-sm tabular-nums"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="quote-email">Correo corporativo</Label>
                    <Input
                      id="quote-email"
                      name="email"
                      type="email"
                      placeholder="nombre@empresa.pe"
                      className="h-11 text-base sm:text-sm"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label>Tipo de servicio *</Label>
                    <ToggleGroup
                      multiple={false}
                      value={[form.service]}
                      onValueChange={(vals) => {
                        if (vals[0]) {
                          updateField("service", String(vals[0]));
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 w-full rounded-xl bg-muted p-1"
                    >
                      <ToggleGroupItem
                        value="combustibles"
                        className="w-full min-h-11 sm:min-h-9 rounded-lg py-2"
                      >
                        Combustibles Líquidos
                      </ToggleGroupItem>
                      <ToggleGroupItem
                        value="carga-pesada"
                        className="w-full min-h-11 sm:min-h-9 rounded-lg py-2"
                      >
                        Carga Pesada / General
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="quote-route">Ruta (Origen y Destino)</Label>
                    <Input
                      id="quote-route"
                      name="route"
                      placeholder="Ej. Refinería Conchán (Lima) hacia Pucallpa"
                      className="h-11 text-base sm:text-sm"
                      value={form.route}
                      onChange={(e) => updateField("route", e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="quote-details">
                      Producto, volumen aproximado y frecuencia
                    </Label>
                    <Textarea
                      id="quote-details"
                      name="details"
                      rows={3}
                      onKeyDown={handleTextareaKeyDown}
                      className="text-base sm:text-sm"
                      placeholder="Tipo de combustible o carga, galonaje/tonelaje estimado y frecuencia."
                      value={form.details}
                      onChange={(e) => updateField("details", e.target.value)}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-destructive tg-panel-enter"
                    >
                      {error}
                    </p>
                  )}

                  <DialogFooter className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2">
                    <Button
                      variant="outline"
                      asChild
                      className="h-11 rounded-full px-5 text-status-verified hover:bg-status-verified-bg hover:text-status-verified tg-pressable"
                    >
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppOutlinedIcon
                          className="mr-2 size-4"
                          aria-hidden="true"
                        />
                        <span>WhatsApp directo</span>
                      </a>
                    </Button>

                    <Button
                      type="submit"
                      disabled={status === "sending"}
                      aria-busy={status === "sending"}
                      className="h-11 font-semibold rounded-full px-6 tg-pressable"
                    >
                      {status === "sending" && (
                        <Spinner size="sm" className="mr-2" aria-hidden="true" />
                      )}
                      <span>Enviar solicitud</span>
                    </Button>
                  </DialogFooter>
                </form>
              </>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
