# Brand Brief — TAGROUP S.A.C.

## Customers
Gerentes de operaciones, jefes de logística, áreas de compras corporativas y comités de homologación/licitación de empresas mineras, petroleras, energéticas, distribuidoras de combustible e industriales en el Perú (ej. perfiles corporativos del sector energía, hidrocarburos y gran minería). Evalúan cumplimiento regulatorio (`OSINERGMIN`, `MTC`, `SUTRAN`), homologación `HODELPE` (Riesgo A — `91.00 / 100`), seguridad `HSEQ` / `MATPEL`, monitoreo satelital `24/7` y capacidad de respuesta antes de cotizar, tanto en escritorio como en tablets/celulares en campo.

## The tools they use every day
- **Transaltisa (`https://transaltisa.pe/`)** (referente visual y estructural aprobado por el cliente): superficie principal blanca limpia (`#FFFFFF`) combinada con bloques ancla en azul petróleo profundo (`--surface-dark`), tipografía industrial `Titillium Web`, carrusel limpio de logos oficiales de certificaciones con auto-avance, banners fotográficos panorámicos `100 %` full-width sin cajas envolventes, mazo fotográfico 3D apilado y `Footer` azul oscuro de 3 columnas esenciales.
- **Portales de homologación y cumplimiento (`HODELPE`, `OECE/RNP`, `SUNAT`, `Tracklog GPS`):** datos numéricos con `tabular-nums`, jerarquía clara y lectura inmediata sin textos redundantes.
- **Correo corporativo y WhatsApp directo (`+51 959 652 955`):** conversión rápida mediante formulario de cotización (`QuoteModal` con envío a correo + salto a WhatsApp) y botón circular flotante de WhatsApp.

## What they value
- **Seguridad y cumplimiento verificable:** homologación HODELPE Nivel de Riesgo A (`91.00 / 100`), protocolos HSEQ (alcotest Lifeloc, control de sueño, entrenamiento HAZMAT I–III) y control satelital GPS Tracklog `24/7` con 6 dispositivos por unidad y precinto hermético.
- **Infraestructura propia y cobertura nacional:** bases operativas propias en Lima (`1,500 m²`, Ate) y Arequipa (`1,200 m²`, Cerro Colorado) conectando 9 polos estratégicos en Costa, Sierra y Selva.
- **Claridad ejecutiva sin ruido:** captar en segundos qué transporta TAGROUP S.A.C., dónde opera, qué certificaciones la respaldan y cómo cotizar o postular.

## Constraints
- **Razón social oficial:** `TAGROUP S.A.C.` (RUC `20610894331`). Reservar la mención a `TAGROUP ORIENTE S.A.C.` únicamente para la página `Nosotros` (`/nosotros`).
- **Pendientes declarados:** No inventar número total exacto de unidades en flota ni vigencias ISO no confirmadas; mantener notas discretas hasta confirmación del cliente.
- **Accesibilidad y ergonomía táctil:** Contraste WCAG AA (`>= 4.5:1`), áreas táctiles `>= 44 × 44 px`, `0 px` de desbordamiento horizontal, soporte completo de teclado y respeto a `prefers-reduced-motion`.

## Brand & UI/UX Decisions (Approved in Production)
- **Colour (`60 / 30 / 10`):**
  - `60 %` Blanco puro (`--background`, `--card`) y piedra fría suave (`--muted`).
  - `30 %` Azul petróleo profundo (`--surface-dark: oklch(0.236 0.032 246.5)`) en portada, paneles de servicios, excelencia operacional, banner de talento, pre-footer y `SiteFooter`.
  - `10 %` Dorado-Ámbar corporativo (`--primary: oklch(0.705 0.162 66.5)`) con **texto interior blanco puro (`--primary-foreground: oklch(1 0 0)`)** en todos los botones primarios; botones secundarios sobre foto oscura (`Ver detalle`) en **blanco puro con texto oscuro**.
- **Type:** `Titillium Web` para titulares (`h1–h4`) + `Plus Jakarta Sans` para cuerpo/controles con `tabular-nums` en todas las métricas, RUC y teléfonos; tipografía ampliada y legible en `SiteHeader` y `SiteFooter`.
- **Layout & Surfaces:** Contenedor maestro amplio `.tg-container` (`max-width: 100rem` / `1600 px`); secciones fotográficas `100 %` full-width **sin cajas azules envolviendo los textos** (*box-free editorial style* con degradados direccionales oscuros); favicon circular transparente.
- **Key Section Signatures:**
  - Portada `100dvh` con *Ken Burns* + `SiteHeader` transparente en `scroll = 0` que pasa a blanco al bajar + línea de tiempo inferior `01 — 02 — 03`.
  - *Nuestros servicios* en paneles verticales expandibles `100vw` (`>= 1024 px`) con indicador táctil `+` en columnas cerradas, grilla `2 × 2` en `768 px` y acordeón táctil en móvil (`título arriba` y botón blanco `Ver detalle →` abajo en `< 1024 px`).
  - *Sedes TAGROUP* con mapa 3D vertical en relieve blanco sin marco oscuro, rutas animadas entre ciudades, 5 tarjetas laterales desde `1280 px` (`xl:`) y barra horizontal deslizable de 1 fila en móvil/tablet.
  - *Certificaciones* con tarjetas cuadradas mostrando únicamente logotipos oficiales en alta resolución y auto-avance infinito (`3200 ms`).
  - *Talento* (`#talento`) panorámico con retrato despejado en la mitad superior en móvil/tablet vertical y texto anclado abajo.
  - *Operaciones y seguridad* en carrusel Embla responsivo (`1` tarjeta en celular, `2` en tablet `768 px`, `3` desde `1024 px`).
- **Icons:** Exclusivamente `ant-design` variante `outlined` (`src/components/icons`), más acentos geométricos institucionales (`PlusAccentMark`, `TriMarker`, `DotMatrixAccent`).
- **Motion, Stacking & Modals:** Animaciones progresivas `ScrollReveal`, barajado físico 3D en `StackedPhotoDeck` encapsulado con `isolate` bajo `<main className="relative z-10 isolate flex-1">` para no invadir jamás a `SiteHeader` (`z-40`), conteo `NumberFlow`, pestañas accesibles `Tabs` en *Nuestra historia*, `QuoteModal` (`z-50`) como *bottom sheet* en celular (`< 640 px`) conectado a `/api/quote` (SMTP / Resend) y `WhatsappFab` (`z-30`) circular verde (`+51 959 652 955`).
