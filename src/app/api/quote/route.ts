import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface QuoteRequestPayload {
  company?: string;
  ruc?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  service?: string;
  route?: string;
  details?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: QuoteRequestPayload;
  try {
    body = (await request.json()) as QuoteRequestPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Formato de solicitud inválido." },
      { status: 400 }
    );
  }

  const company = (body.company ?? "").trim();
  const ruc = (body.ruc ?? "").trim();
  const contactName = (body.contactName ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const service = (body.service ?? "combustibles").trim();
  const route = (body.route ?? "").trim();
  const details = (body.details ?? "").trim();

  if (!company || !contactName || !phone) {
    return NextResponse.json(
      {
        ok: false,
        error: "Completa los campos obligatorios de empresa, contacto y teléfono.",
      },
      { status: 400 }
    );
  }

  if (ruc && !/^\d{11}$/.test(ruc)) {
    return NextResponse.json(
      {
        ok: false,
        error: "El RUC debe contener 11 dígitos numéricos.",
      },
      { status: 400 }
    );
  }

  const serviceLabel =
    service === "carga-pesada"
      ? "Transporte Logístico de Carga Pesada"
      : "Transporte de Combustibles Líquidos (MATPEL)";

  const toAddress =
    process.env.QUOTE_TO_EMAIL?.trim() ||
    "gerencia@tagroup.pe, administracion@tagroup.pe";
  const fromAddress =
    process.env.QUOTE_FROM_EMAIL?.trim() ||
    process.env.SMTP_USER?.trim() ||
    "cotizaciones@tagroup.pe";

  const subject = `Nueva solicitud de cotización: ${company} - ${serviceLabel}`;

  const textBody = [
    "NUEVA SOLICITUD DE COTIZACIÓN - SITIO WEB TAGROUP S.A.C.",
    "--------------------------------------------------------",
    `Empresa / Razón Social: ${company}`,
    `RUC: ${ruc || "No especificado"}`,
    `Contacto y Cargo: ${contactName}`,
    `Teléfono / WhatsApp: ${phone}`,
    `Correo Corporativo: ${email || "No especificado"}`,
    `Servicio Solicitado: ${serviceLabel}`,
    `Ruta (Origen y Destino): ${route || "Por definir"}`,
    `Detalle / Volumen / Frecuencia: ${details || "Sin detalle adicional"}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111F2D; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #111F2D; color: #FFFFFF; padding: 20px 24px;">
        <p style="margin: 0; font-size: 12px; color: #F59E0B; font-weight: 700; text-transform: uppercase;">TAGROUP S.A.C. · Solicitud Web</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">Nueva Solicitud de Cotización B2B</h2>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700; width: 40%;">Empresa / Razón Social</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(company)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">RUC</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(ruc || "No especificado")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">Contacto y Cargo</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(contactName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">Teléfono / WhatsApp</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">Correo Corporativo</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(email || "No especificado")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">Servicio Solicitado</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700; color: #C2410C;">${escapeHtml(serviceLabel)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0; font-weight: 700;">Ruta (Origen y Destino)</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(route || "Por definir")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: 700; vertical-align: top;">Detalle y Volumen</td>
            <td style="padding: 10px 0; white-space: pre-line;">${escapeHtml(details || "Sin detalle adicional")}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  // 1. Direct Corporate SMTP transport (cPanel/Hosting, Google Workspace, Microsoft 365)
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    try {
      const port = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"TAGROUP Web Cotizaciones" <${fromAddress}>`,
        to: toAddress,
        replyTo: email || undefined,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ ok: true, mode: "smtp" });
    } catch (err) {
      console.error("[/api/quote] Error SMTP:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "No se pudo enviar el correo en este momento. Intenta de nuevo o escríbenos por WhatsApp.",
        },
        { status: 502 }
      );
    }
  }

  // 2. Resend HTTP API transport (alternative transactional provider)
  if (process.env.RESEND_API_KEY) {
    try {
      const recipients = toAddress
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `TAGROUP Web <${fromAddress}>`,
          to: recipients,
          reply_to: email || undefined,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!res.ok) {
        throw new Error(`Resend HTTP ${res.status}`);
      }
      return NextResponse.json({ ok: true, mode: "resend" });
    } catch (err) {
      console.error("[/api/quote] Error Resend:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "No se pudo enviar el correo en este momento. Intenta de nuevo o escríbenos por WhatsApp.",
        },
        { status: 502 }
      );
    }
  }

  // 3. Local preview host behavior before domain/SMTP credentials are configured
  const hostHeader = request.headers.get("host") ?? "";
  const isLocalHost =
    process.env.NODE_ENV === "development" ||
    hostHeader.startsWith("localhost") ||
    hostHeader.startsWith("127.0.0.1");

  if (isLocalHost) {
    console.info("[/api/quote] Vista previa local de correo corporativo:\n" + textBody);
    return NextResponse.json({ ok: true, mode: "local_trial" });
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        "El buzón corporativo aún está en configuración. Contáctanos directamente por WhatsApp al +51 959 652 955.",
    },
    { status: 503 }
  );
}
