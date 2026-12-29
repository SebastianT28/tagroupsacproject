# Catálogo de Patrones UI/UX Aprobados — TAGROUP S.A.C.

Referencia técnica de cada apartado desarrollado y validado en el proyecto (`src/components/home/*`), diseñada para mantener consistencia absoluta al editar el `Home` o maquetar páginas internas.

---

## 1. Encabezado Inteligente (`SiteHeader` — `site-header.tsx`)

- **Modos de operación:**
  - `transparentAtTop={true}` (Portada `Home` o héroes `100dvh` oscuros): inicia `fixed inset-x-0 top-0` transparente con `logo-tagroup-darkbg-navbar-512.webp` y enlaces blancos; al superar `window.scrollY > 24` o abrir el menú móvil/tablet, cambia a blanco translúcido `bg-background/95 backdrop-blur-md shadow-sm` con `logo-tagroup-navbar-512.webp` y texto oscuro.
  - `transparentAtTop={false}` (Páginas internas con cabecera clara o `SubpageShell`): `sticky top-0` blanco limpio desde el inicio.
- **Distribución oficial de páginas:**
  - `Inicio` (`/`)
  - `Nosotros ▾` (`/nosotros`, con opción desplegable a `Certificaciones` en `/nosotros/certificaciones` y anclas institucionales)
  - `Servicios ▾` (`/servicios` y subpáginas `/servicios/combustibles-liquidos`, `/servicios/carga-pesada`, `/servicios/operacion-en-convoy`, `/servicios/monitoreo-satelital`)
  - `Noticias` (`/noticias`)
  - `Portal del Empleo` (`/portal-del-empleo`)
  - `Contáctenos` (`/contactenos`)
- **Comportamiento responsivo:**
  - `< 640 px` (Celular): `h-20`; en `scroll = 0` muestra isotipo + hamburguesa (`size-11`); al hacer scroll muestra el botón dorado **`Cotizar` (`h-11 rounded-full px-4 text-xs font-bold`)** junto a hamburguesa.
  - `640 – 1279 px` (Tablet `768 px` y `1024 px`): isotipo + texto `TAGROUP S.A.C. / Transporte y Logística` + botón `Solicitar Cotización` + menú desplegable **debajo del header** en grilla de **2 columnas**.
  - `>= 1280 px` (`xl:`): barra de navegación horizontal completa con menús flotantes `w-96`.

---

## 2. Portada Cinematográfica `100dvh` (`Hero` — `home-page-client.tsx`)

- **Escenario:** `min-h-dvh` a `100 %` de ancho con *crossfade* (`0.85 s`) y zoom suave *Ken Burns* (`scale: 1.07 → 1.0` durante `6.8 s`, desactivado bajo `prefers-reduced-motion`).
- **Limpieza visual obligatoria:**
  - **Sin recuadros azules detrás del titular** y **sin micro-tarjetas descriptivas de escena**.
  - Titular monumental en 2 bloques (`text-surface-dark-foreground` arriba + `text-primary` dorado abajo), subtítulo conciso de 1 línea y fila de CTAs (`Solicitar Cotización →` dorado con texto blanco + botón secundario `outline` oscuro).
  - Contraste garantizado con degradados oscuros direccionales (vertical en `< 1024 px`, horizontal de izquierda a derecha en `lg:+`).
- **Línea de tiempo inferior (`01 — 02 — 03`):**
  - Barra de progreso animada a `60 fps` (`HERO_AUTOPLAY_MS = 6500`), pausada en hover, foco, modal abierto o pestaña inactiva.
  - En celular (`< 640 px`) se ocultan las flechas `← / →` (se navega por *swipe* táctil o toque directo en `01 / 02 / 03` de `~74 × 44 px` + botón `Pausa` `size-11`) con `pr-16` para dejar espacio libre al `WhatsappFab`.

---

## 3. Paneles Verticales Expandibles de Servicios (`services-vertical-panels.tsx`)

- **Desktop y Tablet Horizontal (`>= 1024 px`, `lg:flex` — Opción A aprobada):**
  - Franja `100 %` full-width (`h-128 xl:h-160 2xl:h-168`).
  - Panel activo (`flexGrow: 4.8`): fotografía nítida a pantalla completa con viñeta superior suave, **únicamente el título** arriba a la izquierda y el **botón blanco con letras oscuras `Ver detalle →` (`variant="secondary"`)** arriba a la derecha (cero cajas azules, cero íconos decorativos, cero párrafos y cero botón redundante de cotización).
  - 3 franjas verticales cerradas (`flexGrow: 1`): fondo desenfocado (`blur-xs`), **indicador táctil circular `+` (`size-10`) en la parte superior** (indispensable para tablets `1024 px` sin *hover*) y título corto vertical (`.tg-vertical-label`). En mouse usa *hover* con intención (`65 ms`).
- **Tablet Vertical (`640 – 1023 px`):** Grilla `2 × 2` (`min-h-72 rounded-2xl p-6 flex-col justify-between`) con título a `100 %` arriba y botón blanco `Ver detalle →` abajo a la derecha.
- **Celular (`< 640 px`):** Acordeón vertical táctil (`1` tarjeta abierta `min-h-76 p-6` con título arriba y botón blanco `Ver detalle →` abajo a la derecha + `3` barras compactas `min-h-14` con `+`).

---

## 4. Mapa 3D Vertical en Relieve Blanco (`peru-coverage-map.tsx` + `peru-3d-engine.ts`)

- **Estética:** Relieve 3D extruido vertical de las 25 regiones reales del Perú sobre fondo **blanco limpio** (`alpha: true`, sin caja oscura envolvente), ondas concéntricas sutiles y pulsos animados circulando de ciudad a ciudad por corredores arqueados 3D.
- **Distribución responsiva sin superposiciones:**
  - Las 5 tarjetas flotantes laterales y sus líneas ortogonales SVG se muestran **recién desde `xl:block` (`>= 1280 px`)**. Nunca activarlas en `1024 px` (`lg:`), donde pisarían el norte del mapa.
  - En `< 1280 px` (Celular y Tablet): altura calibrada (`h-96 sm:h-124 lg:h-144`) + barra inferior de 9 ciudades en **1 sola fila deslizable horizontalmente** (`.tg-no-scrollbar .tg-scroll-fade-x`) con auto-centrado horizontal al tocar + descripción breve inmediata (sin botón redundante `"Cotizar ruta"`).

---

## 5. Excelencia Operacional (`operational-excellence-section.tsx`)

- **Composición:** Fotografía superior panorámica a `100 %` de ancho (`h-64 sm:h-96 lg:h-112`) que se funde mediante degradado vertical hacia una base sólida `bg-surface-dark`.
- **Encabezado:** Tres marcadores triangulares `▶▶▶` (`TriMarker`) + titular `EXCELENCIA OPERACIONAL` **sin pastilla ni recuadro translúcido** (`flex-col` centrado en celular, `sm:flex-row` en tablet/desktop).
- **4 pilares sin bordes:**
  - Celular (`< 640 px`): filas horizontales compactas (`ícono size-12 izquierda + título y texto derecha`).
  - Tablet (`640 – 1023 px`): grilla `2 × 2` centrada.
  - Desktop (`>= 1024 px`): 4 columnas conectadas horizontalmente entre íconos blancos lineales (`h-px bg-surface-dark-foreground/40`).

---

## 6. Nuestra Historia, Pestañas, Métricas y Mazo 3D (`home-page-client.tsx` + `section-decor.tsx`)

- **Columna izquierda:** Identidad con isotipo + RUC `20610894331`, pestañas compuestas con la primitiva oficial **`Tabs` (`@/components/ui/tabs`)** (`HISTORIA | MISIÓN | VISIÓN`) y 3 filas de métricas animadas con `NumberFlow` (`tabular-nums`), apiladas en columna en `390 px` y `1024 px` para evitar cortes de paréntesis y en fila horizontal en `768 px` y `>= 1280 px`.
- **Columna derecha (`StackedPhotoDeck`):** Mazo cuadrado 3D en cascada diagonal encapsulado con **`relative z-0 isolate`** y `zIndex` internos bajos (`1..total + 4`, punto decorativo `z-20`) para que jamás se superponga al `SiteHeader` (`z-40`) al hacer scroll; ejecuta coreografía física real de barajado (*peel* lateral manteniendo `z-index` frontal → cambio de profundidad → *tuck* al fondo mientras la siguiente tarjeta avanza), centrado ópticamente en móvil y tablet vertical.

---

## 7. Carrusel Automático de Certificaciones (`certifications-carousel.tsx`)

- **Formato Transaltisa:** Tarjetas cuadradas blancas (`aspect-square rounded-2xl border bg-card`) que muestran **únicamente el logotipo oficial en alta resolución** (`HODELPE`, `ISO 9001`, `ISO 14001`, `ISO 45001`, `OSINERGMIN`, `MTC`, `SUTRAN`, `OECE/RNP`), sin textos largos ni badges internos.
- **Interacción:** `<Carousel>` Embla con `loop: true` y auto-avance cada `3200 ms` (pausado en hover, foco, arrastre táctil, pestaña oculta o `prefers-reduced-motion`).
- **Tamaños por formato:** En celular (`< 640 px`) las flechas `← / →` suben a `SectionTitleRow` y cada tarjeta ocupa `basis-[58%]` (`~200 × 200 px`); desde `sm:` vuelven las flechas laterales flanqueando el carrusel (`sm:basis-1/3 lg:basis-1/4 xl:basis-1/5`).

---

## 8. Banner Panorámico de Talento (`#talento` — `home-page-client.tsx`)

- **Diseño:** Sección dedicada `100 %` full-width de gran altura (`min-h-156 sm:min-h-176 lg:min-h-196 xl:min-h-212`), texto libre **sin caja azul** y botón dorado `Portal del Empleo →` con texto blanco.
- **Regla crítica de retrato en móvil/tablet vertical (`< 1024 px`):** Encuadrar al conductor en la mitad superior (`object-[62%_12%] sm:object-[62%_16%]`) y alinear el bloque de texto abajo (`items-end`) sobre un degradado inferior oscuro (`bg-gradient-to-t from-surface-dark via-surface-dark/80 via-42% to-transparent`) para que **jamás caigan letras encima del rostro humano**.

---

## 9. Operaciones y Seguridad + Mosaico de Clientes (`home-page-client.tsx`)

- **Operaciones y seguridad:** `<Carousel>` Embla responsivo con tarjetas editoriales `16:10`:
  - Celular (`< 640 px`): `1` tarjeta con asomo (`basis-[86%]`).
  - Tablet Vertical (`640 – 1023 px`): `2` tarjetas (`sm:basis-1/2`).
  - Tablet Horizontal y Desktop (`>= 1024 px`): `3` tarjetas (`lg:basis-1/3`).
  - Controles `← / →` (`size-11`) en cabecera y puntos de paginación accesibles (`size-11`) sincronizados con `scrollSnapList()`.
- **Empresas que confían en nosotros:** Grilla `grid-cols-2 md:grid-cols-3` de 6 mosaicos amplios (`p-6 sm:p-8 xl:p-10 min-h-36 sm:min-h-52`) con logotipo oficial y giro/sector conciso.

---

## 10. Conversión Pre-Footer, Footer Oscuro, Modales y WhatsApp

- **Banda Pre-Footer (`#contacto-home`):** Tarjeta `rounded-3xl bg-surface-dark p-8 sm:p-12 xl:p-16` con CTA dorado `Solicitar Cotización →` (texto blanco) + botón `WhatsApp`, acompañada del acento `DotMatrixAccent`.
- **`SiteFooter` (`site-footer.tsx`):** Superficie `bg-surface-dark` con 3 columnas limpias (*Isotipo + Sede Arequipa + Sede Lima* | *`▶ Nuestros sitios` en 2 subcolumnas* | *`▶ Síguenos` con 4 botones circulares `size-12`*) y copyright centrado (`pb-18 sm:pb-12`).
- **`QuoteModal` y `CorporateLegalModal` (`dialog.tsx`, `quote-modal.tsx`):** En celular (`< 640 px`) se despliegan como **hoja inferior (*bottom sheet*, `rounded-t-3xl max-h-[88dvh]`)** con barra guía superior, botón cerrar `size-11` e inputs `text-base sm:text-sm`; en `sm:+` abren como diálogo centrado (`z-50`). `QuoteModal` envía a `/api/quote` (transporte dual SMTP `nodemailer` / Resend API + salto directo a WhatsApp).
- **`WhatsappFab` (`whatsapp-fab.tsx`):** Botón circular flotante verde (`z-30`, `size-12 sm:size-14`) en `bottom-16 right-4 sm:bottom-18 sm:right-6` apuntando a `+51 959 652 955`.

---

## 11. Guía Rápida para Futuras Páginas Internas (`SubpageShell` / Nuevas Rutas)

Al construir a detalle las páginas internas (`/servicios/*`, `/nosotros`, `/nosotros/certificaciones`, `/noticias`, `/portal-del-empleo`, `/seguridad-hseq`, `/contactenos`):
1. Mantener `SiteHeader` (`z-40`), `<main className="relative z-10 isolate flex-1">`, `SiteFooter` (`z-0`), `WhatsappFab` (`z-30`), `QuoteModal` y `CorporateLegalModal` (`z-50`) compartidos.
2. En `/nosotros`: incorporar aquí (y solo aquí) la mención institucional a **TAGROUP ORIENTE S.A.C.** dentro del alcance del grupo empresarial.
3. En `/contactenos`: presentar un formulario directo, simple y rápido con los teléfonos/sedes corporativas (al estilo Transaltisa), diferenciándolo del modal rápido `QuoteModal`.
4. En cada subpágina de `/servicios/*`: enlazar desde el botón blanco `"Ver detalle →"` de `ServicesVerticalPanels`, presentar alcance técnico real del brochure, dispositivos de seguridad y CTA limpio de cotización al cierre.
