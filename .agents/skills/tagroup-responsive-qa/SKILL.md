---
name: tagroup-responsive-qa
description: >-
  Use this skill when auditing, debugging, or verifying responsive UI/UX across
  mobile (390x844), portrait tablet (768x1024), landscape tablet (1024x768), and
  desktop (1440x900 / 1728x1080) on any page or component of the TAGROUP S.A.C.
  website. Includes the 4-tier content-driven breakpoint checklist, Better Design
  MCP verification gates, and a zero-dependency headless Chrome CDP audit script.
---

# TAGROUP S.A.C. — Auditoría y Verificación Responsiva UI/UX

Procedimiento estándar para verificar que cada pantalla o cambio visual en **TAGROUP S.A.C.** funcione sin superposiciones, recortes ni fricción táctil en **Celular**, **Tablet Vertical**, **Tablet Horizontal** y **Desktop**.

---

## 1. Los 4 Formatos Obligatorios de Verificación

Cada vista nueva o editada debe probarse en estos 4 tamaños reales:

| Formato | Viewport (`CSS px`) | Puntos críticos a comprobar en TAGROUP S.A.C. |
| :--- | :--- | :--- |
| **Celular** | `390 × 844` (DPR 2, táctil) | Botón `Cotizar` visible en header al hacer scroll; `0` controles `< 44 × 44 px`; retratos humanos libres de texto en la mitad superior; carruseles de `1` tarjeta con asomo; selector de ciudades en `1` fila deslizable; modales como *bottom sheet* (`rounded-t-3xl`); `WhatsappFab` sin tapar cifras ni flechas. |
| **Tablet Vertical** | `768 × 1024` (DPR 2, táctil) | Menú desplegable bajo el header en **2 columnas**; grillas y carruseles en **2 columnas cómodas** (`sm:basis-1/2`, nunca 3 columnas flacas de `~224 px`); títulos separados de botones en tarjetas fotográficas; retratos despejados arriba. |
| **Tablet Horizontal** | `1024 × 768` (DPR 2, táctil **sin hover**) | **Cero superposición** de tarjetas laterales sobre el Mapa 3D (las tarjetas flotantes recién entran en `xl:` `>= 1280 px`); paneles verticales de servicios con **indicador circular `+`** visible para invitar al toque sin depender de cursor. |
| **Desktop Amplio** | `1440 × 900` y `1728 × 1080` | Barra horizontal completa en `SiteHeader` (`xl:flex`), 5 tarjetas flotantes con líneas ortogonales en `PeruCoverageMap`, 5 certificaciones por vista (`xl:basis-1/5`) y contenedor `.tg-container` (`100rem`) equilibrado. |

---

## 2. Procedimiento Paso a Paso

1. **Verificación estática de tipos y compilación Vercel:**
   ```powershell
   Set-Location "d:\Proyecto web informativa Exlog\Codigo proyecto"
   npx tsc --noEmit
   npm run build
   ```
2. **Puertas de estructura y comprensión (Better Design MCP):**
   - Llamar `get-review-rules` (`category: "visual-design"`).
   - Llamar `review-screen-structure` (`type: "screen"`, pasando `installedComponents` de `src/components/ui/*.tsx` y el código completo de la pantalla). Corregir cualquier primitiva reconstruida a mano (ej. usar `Tabs` o `Carousel` instalados).
   - Llamar `check-comprehension` pasando `knownTerms: ["TAGROUP S.A.C.", "RUC", "MATPEL", "HODELPE", "OSINERGMIN", "MTC", "SUTRAN", "HSEQ", "HAZMAT", "Tracklog"]`.
3. **Ejecutar el script automático de auditoría responsiva y táctil:**
   - Con el servidor `npm run dev` corriendo en `http://localhost:3000`, ejecutar [audit-responsive.mjs](./scripts/audit-responsive.mjs):
     ```powershell
     node "d:\Proyecto web informativa Exlog\Codigo proyecto\.agents\skills\tagroup-responsive-qa\scripts\audit-responsive.mjs" "http://localhost:3000/"
     ```
   - Para guardar capturas PNG de diagnóstico en una carpeta temporal (fuera del repositorio, por ejemplo en `scratch`):
     ```powershell
     node "d:\Proyecto web informativa Exlog\Codigo proyecto\.agents\skills\tagroup-responsive-qa\scripts\audit-responsive.mjs" "http://localhost:3000/" "C:\ruta\temporal\capturas"
     ```
   - **Criterio de aprobación del script:**
     - `overflow === 0` en todos los viewports.
     - `smallTargets.length === 0` (ningún botón, enlace, tab o input visible menor a `44 × 44 px` en viewports móviles/tablet).
     - `runtimeErrors.length === 0`.
4. **Medición geométrica `inspect-spacing` (Better Design MCP):**
   - Llamar `inspect-spacing` en `390`, `1440` y `1728 px` tras hacer scroll completo de arriba abajo para activar `<ScrollReveal>`.
   - Corregir valores fuera de la escala (`4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 128 px`) o recortes involuntarios. *(Recordar: el estilo editorial sin cajas azules sobre fotografía en Portada, Servicios y Talento es un requisito explícito del cliente respaldado por degradados oscuros direccionales).*
5. **Inspección visual humana y apilamiento sobre capturas renderizadas:**
   - Ningún puntaje automático reemplaza revisar las capturas PNG en `390`, `768`, `1024` y `1440 px`: comprobar que ningún titular tape rostros, cabinas principales o mapas, que `WhatsappFab` (`z-30`) no bloquee acciones ni el menú móvil, y que al hacer scroll `SiteHeader` (`z-40`) permanezca siempre **encima** de `StackedPhotoDeck`, mapas 3D y tarjetas (`<main className="relative z-10 isolate flex-1">`).
