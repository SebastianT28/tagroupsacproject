---
name: tagroup-ui-ux-system
description: >-
  Use this skill when designing, building, updating, or extending any page,
  section, banner, carousel, 3D map, navigation, footer, or conversion form for
  the TAGROUP S.A.C. corporate B2B website (Home and internal pages such as
  Servicios, Nosotros, Certificaciones, Noticias, Portal del Empleo, Seguridad
  HSEQ, and Contáctenos). Provides the approved visual tokens, box-free
  full-bleed photography style, installed UI primitives, Ant Design Outlined
  icons, and editorial choreography adapted from transaltisa.pe.
---

# TAGROUP S.A.C. — Sistema de Diseño y Patrones UI/UX

Guía operativa para construir y evolucionar páginas y componentes del sitio web corporativo de **TAGROUP S.A.C.** (RUC `20610894331`) conservando `100 %` de coherencia visual y de experiencia con la página `Home` aprobada.

---

## Flujo de Trabajo al Crear o Editar una Vista

1. **Cargar principios de Better Design MCP antes de maquetar:**
   - Llamar `get-ui-principle` (según el patrón visual: `responsive`, `typography`, `layout`, `motion`) y `get-ux-principle` (según el flujo: `mobile`, `forms`, `positioning`, `tradeoffs`).
   - Explicar siempre los *trade-offs* de diseño al usuario antes de cambiar una dirección estructural (`Gana / Cede / Afecta a / Encaja porque`).
2. **Seleccionar tokens, primitivas e íconos oficiales:**
   - Revisar [Tokens, Primitivas e Iconografía](./references/tokens-and-components.md).
   - Componer exclusivamente con `@/components/ui/*` (`Button`, `Carousel`, `Tabs`, `Dialog`, `ScrollArea`, `Input`, `Textarea`, `Label`, `Badge`, `ToggleGroup`, `Spinner`) e íconos de `@/components/icons` (`ant-design` `outlined`).
3. **Aplicar la arquitectura de secciones y limpieza visual aprobada:**
   - Consultar [Catálogo de Patrones de Sección](./references/section-patterns.md) para replicar el ritmo de amplitud (`.tg-container` `100rem` y bandas `100 %` full-width), alternancia claro/azul oscuro (`--background` vs `--surface-dark`) y estilo fotográfico **sin cajas envolventes** (*box-free*).
4. **Conectar encabezados, pie, aislamiento de capas y conversión corporativa:**
   - Reutilizar `SiteHeader` (`z-40`, `transparentAtTop` solo cuando la página abre con portada fotográfica oscura a pantalla completa; `sticky` blanco en vistas documentales estándar), `<main className="relative z-10 isolate flex-1">` (obligatorio para que `StackedPhotoDeck` ni ningún bloque supere al header al hacer scroll), `SiteFooter` (`bg-surface-dark` en flujo base `z-0`), `WhatsappFab` (`z-30`, `+51 959 652 955`) y `QuoteModal` (`Dialog` en `z-50`, conectado a `/api/quote` con SMTP / Resend).
   - Recordar las restricciones de negocio:
     - **TAGROUP ORIENTE S.A.C.** solo se menciona en `/nosotros`.
     - Botones con fondo dorado (`variant="default"`) siempre llevan **texto blanco**; botones `"Ver detalle"` sobre paneles oscuros llevan **fondo blanco y texto oscuro (`variant="secondary"`)**.
     - No agregar botones `"Solicitar cotización"` redundantes en tarjetas de servicio o mapas donde ya existe navegación dedicada.
5. **Validar calidad, responsividad y compilación Vercel antes de entregar:**
   - Ejecutar `npx tsc --noEmit` y `npm run build` en `Codigo proyecto/`.
   - Pasar `get-review-rules`, `review-screen-structure` (`type: "screen"` con `installedComponents`), `check-comprehension` e `inspect-spacing` (`390`, `1440`, `1728 px`).
   - Activar el skill hermano `tagroup-responsive-qa` para auditar Celular (`390×844`), Tablet Vertical (`768×1024`), Tablet Horizontal (`1024×768`) y Desktop (`1440×900`), comprobando además que `SiteHeader` cubra limpiamente el mazo `StackedPhotoDeck` y demás secciones durante el scroll.

---

## Referencias Detalladas (Carga Progresiva)

- **[Catálogo de Patrones de Sección y Páginas Internas](./references/section-patterns.md):** Anatomía exacta de los 10 patrones aprobados en `Home` (`SiteHeader`, Portada `100dvh`, Paneles Verticales de Servicios, Mapa 3D Blanco, Excelencia Operacional, Nuestra Historia + Mazo 3D, Carrusel de Certificaciones, Banner Talento, Carrusel de Operaciones + Clientes, Pre-Footer/Footer/Modales) y cómo adaptarlos a páginas internas.
- **[Tokens, Primitivas UI, Animaciones e Iconografía](./references/tokens-and-components.md):** Variables CSS OKLCH, clases utilitarias (`.tg-container`, `.tg-pressable`, `.tg-no-scrollbar`, `.tg-scroll-fade-x`), mapeo de primitivas instaladas y lista completa de íconos disponibles.
