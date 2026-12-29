# Tokens, Primitivas UI, Animaciones e Iconografía — TAGROUP S.A.C.

Referencia exacta de variables CSS (`src/app/globals.css`), componentes base (`src/components/ui/*`) e íconos (`src/components/icons/*`) instalados en el proyecto.

---

## 1. Tokens Semánticos de Color (`src/app/globals.css`)

Nunca escribir valores hexadecimales ni clases de color primitivas (`bg-amber-500`, `bg-slate-900`, `text-white`) en código de producto; usar siempre los roles del tema:

| Rol / Clase Tailwind | Token CSS (`OKLCH`) | Uso aprobado en TAGROUP S.A.C. |
| :--- | :--- | :--- |
| `bg-background` / `bg-card` | `oklch(1 0 0)` | Superficie blanca principal (`60 %`), tarjetas editoriales, mapa 3D blanco y certificaciones. |
| `bg-muted` / `bg-accent` | `oklch(0.9842 0.0034 247.86)` / `oklch(0.9683 ...)` | Fondos suaves de inputs, chips pasivos y estados hover sobre claro. |
| `text-foreground` | `oklch(0.236 0.032 246.5)` | Texto principal oscuro (grafito petróleo profundo) con contraste AAA sobre blanco. |
| `text-muted-foreground` | `oklch(0.4455 0.0374 257.28)` | Párrafos secundarios, subtítulos y etiquetas de soporte sobre fondo claro. |
| `bg-surface-dark` | `oklch(0.236 0.032 246.5)` | Ancla institucional azul oscuro (`30 %`): Hero, Servicios, Excelencia, Talento, Pre-Footer y Footer. |
| `bg-surface-dark-elevated` | `oklch(0.285 0.038 246.5)` | Controles circulares, paneles cerrados y hover sobre superficie oscura. |
| `text-surface-dark-foreground` | `oklch(0.99 0 0)` | Titulares y texto blanco nítido sobre secciones oscuras o fotografías con scrim. |
| `text-surface-dark-muted` | `oklch(0.855 0.014 252)` | Subtítulos y descripciones legibles sobre fondo azul oscuro. |
| `border-surface-dark-border` | `oklch(0.35 0.036 246.5)` | Líneas divisorias sutiles en Hero, paneles verticales y Footer oscuro. |
| `bg-primary` / `hover:bg-primary-hover` | `oklch(0.705 0.162 66.5)` / `oklch(0.655 ...)` | Dorado-Ámbar corporativo (`10 %`) para CTAs principales y barras de progreso activas. |
| `text-primary-foreground` | `oklch(1 0 0)` | **Blanco puro obligatorio** al interior de todo botón con fondo `bg-primary`. |
| `bg-secondary` + `text-secondary-foreground` | `oklch(1 0 0)` + `oklch(0.236 ...)` | Botón blanco de alto contraste con letras oscuras (`Ver detalle →` en paneles oscuros). |
| `text-accent-energy` | `oklch(0.553 0.195 38.4)` | Naranja energético industrial para acentos (`PlusAccentMark`, `TriMarker`, métrica destacada HODELPE y badges sobre blanco). |
| `bg-status-verified` / `text-status-verified` | `oklch(0.508 0.118 165.6)` | Verde semántico verificado para confirmación de envío, sedes propias y botón oficial de WhatsApp. |

---

## 2. Clases Utilitarias Propias (`src/app/globals.css`)

- **Escala raíz de escritorio (`html { font-size: 80%; }` desde `1024 px`)**: Calibra `1rem = 12.8px` en laptops y monitores (`>= 1024 px`) para reproducir al `100 %` de zoom en Vercel la proporción ejecutiva aprobada al `80 %`, conservando `1rem = 16px` en `< 1024 px` para ergonomía táctil móvil.
- **`.tg-container`**: Contenedor maestro centrado `max-width: 100rem` con padding horizontal responsivo en escala (`1rem` → `1.5rem` en `640 px` → `2.5rem` en `1024 px` → `3rem` en `1280 px`).
- **`.tg-vertical-label`**: Texto vertical rotado `180deg` (`writing-mode: vertical-rl`) para las columnas colapsadas de `ServicesVerticalPanels`.
- **`.tg-pressable`**: Micro-interacción táctil (`active: scale(0.97)` en `150 ms`), desactivada automáticamente en `prefers-reduced-motion: reduce`.
- **`.tg-hover-lift`**: Elevación sutil (`-0.1875rem`) restringida estrictamente a `@media (hover: hover) and (pointer: fine)` para evitar estados hover pegados en pantallas táctiles.
- **`.tg-panel-enter`**: Entrada suave (`220 ms`, `translateY(0.375rem) → 0`) al cambiar pestañas o fichas de sedes.
- **`.tg-no-scrollbar` + `.tg-scroll-fade-x`**: Oculta la barra de scroll nativa y difumina suavemente el borde derecho (`1.75rem`) en rieles horizontales deslizables en móvil y tablet (`< 1280 px`).
- **`<ScrollReveal>` (`src/components/home/scroll-reveal.tsx`)**: Aparición progresiva al bajar por la página (`0.5 s`, curva `[0.23, 1, 0.32, 1]`, tope de `delay <= 0.24 s`, render inmediato sin opacidad oculta cuando `prefers-reduced-motion` está activo).
- **Jerarquía de apilamiento (`z-index` e `isolate`):** Todo `<main>` de página debe llevar `relative z-10 isolate flex-1` (y componentes con capas apiladas como `StackedPhotoDeck` llevan `relative z-0 isolate`) para que ningún elemento de contenido supere jamás al `SiteHeader` (`z-40`), manteniendo `SiteFooter` en flujo base (`z-0`), `WhatsappFab` en `z-30`, `SiteHeader` en `z-40` y modales/popovers (`Dialog`, `Popover`, `DropdownMenu`) en `z-50`.

---

## 3. Mapeo de Primitivas Instaladas (`@/components/ui/*`)

Antes de escribir cualquier control interactivo, usar las primitivas del sistema:

- **Acciones y enlaces con apariencia de botón:** `Button` (`@/components/ui/button`, usar `asChild` con `<Link>` o `<a>`).
  - `variant="default"`: fondo dorado `bg-primary` + texto blanco `text-primary-foreground` + `border-transparent`.
  - `variant="secondary"`: fondo blanco + texto oscuro (ideal sobre fotos oscuras).
  - `variant="outline"` / `variant="ghost"`: controles secundarios, chips de sedes y botones de ícono (`size="icon"`, siempre `size-11` o mayor para `>= 44 × 44 px`).
- **Carruseles horizontales táctiles:** `Carousel`, `CarouselContent`, `CarouselItem`, `type CarouselApi` (`@/components/ui/carousel`, basado en Embla con `data-slot="carousel"`).
- **Pestañas de contenido:** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (`@/components/ui/tabs`). Nunca usar `role="tab"` manual.
- **Modales y hojas inferiores en móvil:** `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter` (`@/components/ui/dialog`, ya configurado como *bottom sheet* `rounded-t-3xl` en `< 640 px` y modal centrado en `sm:+`, con botón cerrar `size-11`).
- **Formularios:** `Input`, `Textarea`, `Label`, `ToggleGroup`, `ToggleGroupItem`, `Select`, `RadioGroup`, `Checkbox`, `Spinner`, `ScrollArea` (inputs siempre con `text-base sm:text-sm` y `h-11` para ergonomía móvil).
- **Etiquetas de estado:** `Badge` (`@/components/ui/badge`, ej. `variant="success-light"` para bases propias).

---

## 4. Iconografía Instalada (`@/components/icons` — `ant-design` `outlined`)

Todos los íconos de interfaz provienen de `src/components/icons/index.ts` (`src/components/icons/.library.json`):

- **Navegación y controles:** `ArrowLeftOutlinedIcon`, `ArrowRightOutlinedIcon`, `CaretRightOutlinedIcon`, `CloseOutlinedIcon`, `DownOutlinedIcon`, `MenuOutlinedIcon`, `MinusOutlinedIcon`, `PauseOutlinedIcon`, `PlusOutlinedIcon`, `ReloadOutlinedIcon`.
- **Operaciones, transporte y seguridad:** `AimOutlinedIcon`, `AuditOutlinedIcon`, `BankOutlinedIcon`, `BookOutlinedIcon`, `BulbOutlinedIcon`, `CheckCircleOutlinedIcon`, `ClockCircleOutlinedIcon`, `DashboardOutlinedIcon`, `EnvironmentOutlinedIcon`, `GlobalOutlinedIcon`, `LockOutlinedIcon`, `RiseOutlinedIcon`, `SafetyCertificateOutlinedIcon`, `SafetyOutlinedIcon`, `TeamOutlinedIcon`, `TruckOutlinedIcon`, `VideoCameraOutlinedIcon`.
- **Contacto y redes:** `LinkedinOutlinedIcon`, `MailOutlinedIcon`, `MessageOutlinedIcon`, `PhoneOutlinedIcon`, `WhatsAppOutlinedIcon`.
- **Marcas geométricas decorativas (`src/components/home/section-decor.tsx`):** `PlusAccentMark` (`+++` junto a títulos de sección), `TriMarker` (`▶` en Excelencia Operacional y Footer) y `DotMatrixAccent` (matriz de puntos `5 × 4` en transiciones).

> Si una nueva página requiere un ícono adicional que no esté en `src/components/icons/`, instalarlo desde la misma familia **`ant-design` (`outlined`)** mediante las herramientas `find-icons` / `install-icons` de Better Design MCP; nunca mezclar `lucide-react` ni SVGs sueltos.
