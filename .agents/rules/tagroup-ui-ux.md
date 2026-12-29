---
description: Reglas obligatorias de diseño UI, UX, marca, accesibilidad, componentes y continuo responsivo (Celular, Tablet y Desktop) para el sitio web corporativo B2B de TAGROUP S.A.C.
trigger: always_on
---

# Reglas UI y UX del Proyecto — TAGROUP S.A.C.

Estas reglas codifican todas las decisiones visuales, de interacción, arquitectura de información y diseño responsivo aprobadas para el sitio web corporativo informativo B2B de **TAGROUP S.A.C.** (RUC `20610894331`). Se aplican obligatoriamente al modificar la página `Home` y al construir cualquier página interna (`/servicios/*`, `/nosotros`, `/nosotros/certificaciones`, `/noticias`, `/portal-del-empleo`, `/seguridad-hseq`, `/contactenos`).

---

## 1. Identidad Corporativa, Referente y Alcance de Contenido

- **Razón social oficial:** `TAGROUP S.A.C.` (RUC `20610894331`), transporte terrestre de combustibles líquidos (MATPEL) y carga pesada a nivel nacional en el Perú (anteriormente consultado como Exlog, actualizado definitivamente a TAGROUP S.A.C.).
- **Referente estructural UI/UX:** `https://transaltisa.pe/`, replicando su autoridad industrial, ritmo editorial, limpieza visual, carrusel de logos de certificaciones y disposición de `Footer`, adaptados `100 %` a la paleta, sedes, flota y datos reales de TAGROUP S.A.C.
- **Alcance de empresas del grupo:** Mencionar a **TAGROUP ORIENTE S.A.C.** **únicamente** en la página `Nosotros` (`/nosotros`), nunca en la portada `Home`.
- **Integridad de datos (`Cero invención`):** No inventar cifras pendientes (ej. número total exacto de unidades de flota o estado 2026 de certificaciones ISO por confirmar). Mantener notas discretas o consultar el cuestionario en `Requerimientos/`.
- **Canal oficial de WhatsApp:** Redirigir siempre a `+51 959 652 955` con el mensaje predeterminado: `"Buen día, necesito más información de su servicio de transporte"`.
- **Favicon e isotipo:** Conservar el favicon circular con fondo transparente (`src/app/icon.png`, `src/app/favicon.ico`, `src/app/apple-icon.png`), nunca con recuadro blanco cuadrado. Usar `logo-tagroup-darkbg-navbar-512.webp` sobre fondos oscuros/transparentes y `logo-tagroup-navbar-512.webp` sobre fondos blancos.

---

## 2. Sistema de Color (60 / 30 / 10), Botones y Contraste

Usar exclusivamente los tokens semánticos OKLCH definidos en `src/app/globals.css` (nunca colores hexadecimales o primitivos sueltos en componentes):

- **60 % Superficies claras (`--background`, `--card`, `--muted`):** Fondo blanco puro para lectura ejecutiva limpia, mapas en relieve blanco y grillas editoriales.
- **30 % Azul petróleo profundo (`--surface-dark`, `--surface-dark-elevated`):** Superficie ancla institucional en Portada `100dvh`, paneles de *Nuestros servicios*, *Excelencia Operacional*, banner *Talento*, banda de conversión Pre-Footer y **`SiteFooter` completo**.
- **10 % Dorado-Ámbar corporativo (`--primary: oklch(0.705 0.162 66.5)`):**
  - **Texto blanco obligatorio en botones dorados:** Todo botón con fondo dorado/ámbar (`variant="default"`: *Solicitar Cotización*, *Cotizar*, *Portal del Empleo*, *Enviar solicitud*) **debe llevar texto interior blanco puro (`--primary-foreground: oklch(1 0 0)`)** y `border-transparent`. Prohibido usar texto negro sobre fondo dorado.
  - **Botones de acción sobre paneles fotográficos oscuros (`Ver detalle`):** Usar **fondo blanco puro con texto oscuro (`variant="secondary"`)** para máxima captación visual sobre fotografía.
  - **Cero CTAs redundantes:** No repetir botones de `"Solicitar cotización"` o `"Cotizar ruta"` dentro de los paneles de servicios (solo `"Ver detalle"`) ni dentro del apartado del Mapa 3D (solo descripción breve de la sede).

---

## 3. Tipografía, Contenedor Maestro, Escala e Iconografía

- **Tipografía:**
  - Títulos (`h1–h4`): `Titillium Web` (`--font-titillium`).
  - Cuerpo y controles: `Plus Jakarta Sans` (`--font-jakarta`).
  - Cifras, RUC (`20610894331`), puntajes (`91.00 / 100`), metraje (`2,700 m²`, `1,500 m²`, `1,200 m²`), teléfonos y contadores (`01 / 03`): aplicar siempre `tabular-nums`.
  - Mantener tamaños legibles en `SiteHeader` (`text-base xl:text-lg`) y `SiteFooter` (`text-base xl:text-lg`) para lectura sin esfuerzo.
- **Contenedor maestro amplio (`.tg-container`) y escala raíz de escritorio (`80 %`):**
  - En escritorio y laptops (`@media (min-width: 1024px)`), `html` aplica **`font-size: 80%` (`1rem = 12.8px`)** para que al `100 %` de zoom del navegador (especialmente en laptops Windows `1080p` con escala del sistema al `125 %`) toda la interfaz conserve la proporción ejecutiva estilizada aprobada, manteniendo `100 %` (`16px`) en celulares y tablets verticales (`< 1024px`) para respetar áreas táctiles `>= 44 px` e inputs sin zoom forzado en iOS.
  - `.tg-container` usa ancho máximo `100rem` con márgenes laterales responsivos (`1rem` móvil, `1.5rem` tablet, `2.5rem` `lg`, `3rem` `xl`). Los apartados full-bleed (*Portada*, *Nuestros servicios* en desktop, *Excelencia Operacional*, *Talento*) ocupan el `100 %` del ancho de pantalla.
- **Escala geométrica estricta:**
  - Usar valores de la escala del sistema (`4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 128 px` mediante utilidades Tailwind / `rem` en hojas CSS; nunca longitudes arbitrarias en `px`).
  - En tarjetas con bordes muy redondeados (`rounded-2xl` / `rounded-3xl`), mantener padding interior proporcional (`p-6` a `p-16`, al menos `0.6 × radio`).
- **Iconografía unificada (`@/components/icons`):**
  - Usar exclusivamente la librería asignada **`ant-design` variante `outlined`** exportada desde `src/components/icons` (definida en `src/components/icons/.library.json`).
  - Prohibido usar `lucide-react`, emojis o SVGs improvisados para controles de interfaz. Solo se permiten los acentos geométricos institucionales (`PlusAccentMark`, `TriMarker`, `DotMatrixAccent`) y logotipos vectoriales oficiales.

---

## 4. Limpieza Visual y Fotografía Editorial (*Box-Free Full-Bleed*)

- **Prohibido envolver textos en cajas o pastillas azules sobre fotografías:** En *Portada (`Hero`)*, *Nuestros servicios*, *Excelencia Operacional* y *Talento (`Únete a nuestro equipo`)*, los titulares y textos van libres sobre la imagen respaldados únicamente por degradados oscuros direccionales (`bg-gradient-to-r`, `bg-gradient-to-t` o `bg-gradient-to-b` con `from-surface-dark/80..95`).
- **Prohibido agregar micro-recuadros descriptivos sobre fotos de portada o servicios:** No colocar tarjetas flotantes tipo `"Escena 01..."`, íconos decorativos sueltos ni párrafos largos encima de los paneles de servicios (conservar únicamente el título limpio y el botón blanco `"Ver detalle →"`).
- **Redacción destilada:** Eliminar palabras de relleno, adjetivos grandilocuentes y etiquetas en mayúsculas espaciadas (`uppercase tracking-widest`) encima de `h1/h2/h3`. Cada bloque tiene un titular claro, a lo sumo una línea de soporte concisa y una acción principal.
- **Fotografía realista:** Todas las imágenes deben mantener estética documental industrial peruana realista en `.webp` optimizado (`Costa, Sierra y Selva`, cisternas inoxidables, EPPs reglamentarios, central GPS Tracklog), evitando estética artificial o de stock extranjero genérico.

---

## 5. Arquitectura de Navegación, Componentes y Conversión

- **Estructura oficial del encabezado (`SiteHeader`):**
  - `Inicio` (`/`)
  - `Nosotros ▾` (`/nosotros`, incluyendo `Certificaciones` en `/nosotros/certificaciones` y subsecciones institucionales)
  - `Servicios ▾` (`/servicios` + páginas individuales por servicio: *Combustibles Líquidos*, *Carga Pesada*, *Operación en Convoy*, *Monitoreo Satelital 24/7*)
  - `Noticias` (`/noticias`)
  - `Portal del Empleo` (`/portal-del-empleo`)
  - `Contáctenos` (`/contactenos`)
  - CTA primario derecho: `Solicitar Cotización` (abre `QuoteModal`).
  - En páginas con portada cinematográfica full-screen (`transparentAtTop`), el header inicia `fixed` transparente con texto/logo blanco en `scroll = 0` y transiciona suavemente a blanco sólido (`bg-background/95 backdrop-blur-md`) al superar `scrollY > 24` o al abrir el menú móvil/tablet.
- **Composición obligatoria con primitivas instaladas (`@/components/ui/*`):**
  - Consultar `src/.better-design/index.md` y `src/.better-design/rules.md`.
  - Usar siempre `Button`, `Carousel` (Embla), `Tabs`, `Dialog`, `ScrollArea`, `Input`, `Textarea`, `Label`, `Badge`, `ToggleGroup` y `Spinner` desde `@/components/ui/*`. Prohibido reconstruir pestañas (`role="tab"` manuales — usar `Tabs` como en *Nuestra historia* del `Home`), modales o carruseles con HTML crudo.
  - Mantener las secciones corporativas siempre visibles para lectura rápida B2B (evitar ocultar valores o diferenciadores detrás de acordeones innecesarios en desktop y evitar `hover:underline` en filas o enlaces interactivos).
- **Jerarquía estricta de apilamiento (`z-index` e `isolation: isolate`):**
  - Todo contenedor `<main>` de página (`HomePageClient`, `NosotrosPageClient`, `SubpageShell` y futuras vistas) debe declararse con **`relative z-10 isolate flex-1`**, y los componentes con capas internas apiladas como `StackedPhotoDeck` deben llevar **`relative z-0 isolate`** con `zIndex` internos bajos (`1..total + 4`).
  - Esto garantiza que ninguna pila fotográfica 3D, tarjeta ni mapa cubra jamás al `SiteHeader` al hacer scroll, respetando el orden global: `SiteFooter` (`z-0`) < `<main>` aislado (`z-10`, conservando visibles las matrices `DotMatrixAccent` en transiciones) < `WhatsappFab` (`z-30`) < `SiteHeader` y su menú desplegable (`z-40`) < modales `Dialog` / `Popover` / `DropdownMenu` (`z-50`).
- **Flujos de conversión B2B:**
  - **`QuoteModal` (Solicitud rápida):** Envía los datos de la empresa/contacto (con validación de RUC de 11 dígitos) al endpoint `/api/quote` con soporte dual **SMTP Corporativo (`nodemailer`)** / **Resend API**, e incluye acción directa a WhatsApp (`+51 959 652 955`).
  - **`WhatsappFab`:** Botón flotante **circular verde** (`z-30`) de alta visibilidad en esquina inferior derecha (`bottom-16 right-4 size-12` en celular; `sm:bottom-18 sm:right-6 sm:size-14` en tablet/desktop), nunca como ventana modal intrusiva y siempre despejado de controles inferiores.
  - **`SiteFooter`:** Fondo azul oscuro (`bg-surface-dark`), distribuido en 3 bloques limpios fieles al referente (*Marca + Sede Arequipa + Sede Lima* | *`▶ Nuestros sitios` en 2 columnas esenciales* | *`▶ Síguenos` con íconos circulares*) y línea centrada de copyright.

---

## 6. Continuo Responsivo en 4 Formatos (Celular, Tablet y Desktop)

Diseñar y verificar cada vista en **4 tramos guiados por el contenido**, nunca activando layouts complejos de escritorio en anchos táctiles donde se superpongan:

1. **Celular (`360 – 639 px` / `390 × 844 px`):**
   - Header compacto (`h-20`) que muestra el botón dorado **`Cotizar` (`h-11`)** al hacer scroll junto al botón hamburguesa (`size-11`). El menú abre **debajo del header** (nunca como cajón lateral).
   - Portada `100dvh`: ocultar flechas `← / →` inferiores redundantes para que los selectores `01 / 02 / 03` (`~74 × 44 px`) y `Pausa` (`44 × 44 px`) superen holgadamente el área táctil mínima y dejen margen derecho libre (`pr-16`) al `WhatsappFab`.
   - *Nuestros servicios*: acordeón vertical táctil donde la tarjeta abierta separa **título arriba (`100 %` ancho)** y **botón blanco `Ver detalle →` abajo a la derecha**.
   - *Mapa 3D (`Sedes`)*: altura calibrada (`h-96`) + barra de 9 ciudades en **1 sola fila deslizable horizontalmente** (`.tg-no-scrollbar .tg-scroll-fade-x`) + descripción inmediata, de modo que **mapa + selector + descripción se vean juntos en una sola pantalla**.
   - *Excelencia Operacional*: triángulos `▶▶▶` centrados sobre el título sin caja y 4 pilares en filas horizontales compactas (`ícono izquierda + texto derecha`).
   - *Certificaciones* y *Operaciones y seguridad*: carruseles táctiles `<Carousel>` de `1` tarjeta protagonista con asomo lateral (`basis-[58%]` en Certificaciones con flechas en cabecera; `basis-[86%]` en Operaciones).
   - *Modales (`DialogContent`)*: se anclan al borde inferior como **hoja inferior (*bottom sheet*, `rounded-t-3xl max-h-[88dvh]`)** con barra guía superior, botón cerrar `size-11` e inputs de `16 px` (`text-base sm:text-sm`) para evitar zoom forzado en iOS.
2. **Tablet Vertical (`640 – 1023 px` / `768 × 1024 px`):**
   - Header con logotipo + texto `TAGROUP S.A.C.` + `Solicitar Cotización` + menú desplegable bajo el header en **grilla de 2 columnas**.
   - *Nuestros servicios*: grilla `2 × 2` con título arriba a ancho completo y botón `Ver detalle →` abajo a la derecha.
   - *Operaciones y seguridad*: carrusel de **`2` tarjetas cómodas por fila (`sm:basis-1/2`)** (prohibido forzar 3 columnas angostas en `768 px`).
   - *Banners con retrato humano (`#talento`)*: en todo formato retrato (`< 1024 px`), encuadrar el rostro despejado en la mitad superior y anclar titular, texto y CTA en el tercio inferior (`items-end`) con degradado inferior oscuro (`bg-gradient-to-t`).
3. **Tablet Horizontal (`1024 – 1279 px` / `1024 × 768 px`, táctil sin cursor):**
   - Mantener header compacto con menú de 2 columnas y mapa 3D **sin tarjetas flotantes laterales** (para evitar cualquier superposición sobre el relieve del Perú).
   - *Nuestros servicios*: activar los paneles verticales expandibles (`lg:flex h-128`) incorporando siempre el **indicador táctil circular `+` (`size-10`)** en la parte superior de cada columna cerrada, ya que en iPad no existe *hover*.
4. **Desktop Amplio (`>= 1280 px` / `1440 px` y `1728 px`):**
   - Activar en `xl:` la barra horizontal completa de navegación en `SiteHeader` y las 5 tarjetas flotantes laterales con líneas guía ortogonales en `PeruCoverageMap` (`xl:h-196`), junto con 5 logos visibles en `CertificationsCarousel` (`xl:basis-1/5`).

---

## 7. Movimiento, Accesibilidad y Puertas de Calidad

- **Estándar táctil, geométrico y visual:** `0 px` de desbordamiento horizontal (`overflow-x: clip`), `100 %` de controles visibles con área táctil **`>= 44 × 44 px`**, contraste mínimo WCAG AA (`>= 4.5:1` en texto normal, `>= 3:1` en titulares grandes), foco de teclado visible (`focus-visible:ring-2 focus-visible:ring-ring`), sombras sobrias o bordes limpios en tarjetas, y alineación `items-start` con centrado óptico en la primera línea cuando un marcador `TriMarker` (`▶`) acompaña texto susceptible de envolverse en varias líneas.
- **Movimiento sobrio y accesible:** Curvas rápidas de desaceleración (`cubic-bezier(0.23, 1, 0.32, 1)`, `150–360 ms`), micro-presión táctil `.tg-pressable`, elevación hover restringida a `@media (hover: hover) and (pointer: fine)`, pausa automática de carruseles en hover/foco/arrastre/pestaña oculta y respeto total a `prefers-reduced-motion`.
- **Preparación productiva para Vercel:** Mantener `metadataBase`, `sitemap.ts` y `robots.ts` sincronizados con `NEXT_PUBLIC_SITE_URL`, herramientas de desarrollo (`DevTools`) cargadas dinámicamente solo en `NODE_ENV === "development"`, y `.env.example` versionado en Git.
- **Verificación antes de entregar UI:** Ejecutar `npx tsc --noEmit` y `npm run build`, las herramientas de **Better Design MCP** (`get-ui-principle`, `get-ux-principle`, `get-review-rules`, `review-screen-structure`, `check-comprehension` e `inspect-spacing` en `390`, `1440` y `1728 px`) y verificar capturas renderizadas reales en Celular, Tablet y Desktop (incluyendo que `SiteHeader` cubra limpiamente el contenido al hacer scroll).
