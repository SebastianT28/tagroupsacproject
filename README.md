# TAGROUP S.A.C. — Sitio Web Corporativo B2B (`tagroup-web`)

Sitio web corporativo informativo y plataforma de captación comercial B2B para **TAGROUP S.A.C.** (**RUC `20610894331`**), empresa peruana especializada en el transporte terrestre de combustibles líquidos (**MATPEL**) y carga pesada a nivel nacional en Costa, Sierra y Selva.

---

## 1. Stack Tecnológico

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, TypeScript `5`, React `19.3`)
- **Estilos y Sistema de Diseño:** Tailwind CSS `v4` (`@tailwindcss/turbopack`) con tokens semánticos OKLCH (`60 %` superficies claras / `30 %` azul petróleo institucional / `10 %` dorado-ámbar corporativo) y primitivas accesibles en `src/components/ui/*`
- **Visualización 3D Geográfica:** Motor WebGL propio sobre **Three.js** (`src/components/home/peru-3d-engine.ts`) con extrusión departamental del Perú, arcos logísticos animados y 9 polos operativos
- **Interacción y Movimiento:** `embla-carousel-react`, `motion/react`, `@number-flow/react` y `@base-ui/react` con soporte completo para `prefers-reduced-motion`
- **Conversión Comercial B2B:** Endpoint `/api/quote` con soporte dual **SMTP Corporativo (`nodemailer`)** / **Resend API** e integración directa con WhatsApp Corporativo (`+51 959 652 955`)

---

## 2. Estructura Principal del Proyecto

```text
src/
├── app/
│   ├── api/quote/route.ts          # API B2B para envío de solicitudes de cotización
│   ├── nosotros/                   # Página institucional Nosotros + subruta Certificaciones
│   ├── servicios/                  # Catálogo de servicios y rutas por especialidad
│   ├── cobertura/                  # Cobertura nacional y bases propias
│   ├── seguridad-hseq/             # Estándares HSEQ y prevención MATPEL
│   ├── noticias/                   # Sala de novedades operativas
│   ├── portal-del-empleo/          # Convocatoria de talento y conductores
│   ├── contactenos/                # Canal directo de contacto corporativo
│   ├── globals.css                 # Tokens OKLCH, contenedor .tg-container y utilidades
│   ├── layout.tsx                  # Metadatos SEO, JSON-LD Organization y tipografías
│   ├── page.tsx                    # Portada principal (Home)
│   ├── robots.ts                   # Reglas de indexación SEO
│   └── sitemap.ts                  # Mapa XML del sitio
├── components/
│   ├── home/                       # Header, Footer, Hero 100dvh, Paneles de Servicios, Mapa 3D, Modales
│   ├── nosotros/                   # Secciones de Nuestro ADN, Hitos, Cisterna 3/4, Misión/Visión, Pilares y Valores
│   ├── icons/                      # Iconografía unificada Ant Design Outlined
│   └── ui/                         # Primitivas UI accesibles del sistema de diseño
└── data/
    ├── peru-departments-geo.ts     # Geometría departamental del Perú para el mapa 3D
    ├── tagroup-home.ts             # Datos corporativos verificados de Home y navegación
    └── tagroup-nosotros.ts         # Datos institucionales verificados de Nosotros y TAGROUP ORIENTE S.A.C.
```

---

## 3. Ejecución en Entorno Local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno opcionales
cp .env.example .env.local

# 3. Iniciar servidor de desarrollo (http://localhost:3000)
npm run dev

# 4. Verificación de tipos y compilación de producción
npx tsc --noEmit
npm run build
```

---

## 4. Guía de Despliegue en Vercel

El proyecto está listo para desplegarse directamente en **Vercel** con detección nativa de Next.js:

1. Importar el repositorio de GitHub en [Vercel New Project](https://vercel.com/new).
2. **Framework Preset:** `Next.js` (detectado automáticamente).
   - *Nota:* Si el repositorio tiene su raíz en esta carpeta (`Codigo proyecto`), dejar **Root Directory** en `./`. Si el repositorio incluye la carpeta padre del espacio de trabajo, establecer **Root Directory** en `Codigo proyecto`.
3. **Build & Output Settings:**
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
4. **Environment Variables (`Project Settings > Environment Variables`):**

| Variable | Requerida | Descripción |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | URL pública canónica (ej. `https://tagroup.pe` o el dominio `.vercel.app` asignado). |
| `QUOTE_TO_EMAIL` | Opcional | Correos receptores separados por coma (por defecto `gerencia@tagroup.pe, administracion@tagroup.pe`). |
| `QUOTE_FROM_EMAIL` | Opcional | Remitente corporativo autorizado (por defecto `cotizaciones@tagroup.pe`). |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Al activar correo SMTP | Credenciales SMTP del hosting corporativo, Google Workspace o Microsoft 365. |
| `RESEND_API_KEY` | Alternativa a SMTP | API Key de Resend si se prefiere envío transaccional por HTTP en lugar de SMTP. |
