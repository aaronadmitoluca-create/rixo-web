# RIXO · Sitio web oficial

Sitio público de **RIXO – Cremerías y Minisúper** (San Mateo Atenco, Estado de México).
Construido con **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** y TypeScript.
Se exporta como sitio estático: carga rápida, hosting económico (Vercel, Netlify, Cloudflare Pages, Firebase Hosting) y HTTPS incluido.

## Comenzar

```bash
npm install
cp .env.example .env.local   # completa número de WhatsApp, endpoint de formularios, hojas, etc.
npm run dev                  # http://localhost:3000
npm run build                # genera /out listo para publicar
```

## Qué incluye

| Sección | Estado |
|---|---|
| Encabezado fijo, menú móvil, WhatsApp y acceso a Mi RIXO | ✅ |
| Hero + banner dinámico (editable) | ✅ |
| Beneficios | ✅ |
| Ofertas semanales con modalidades de precio, vigencia y sucursales, filtro por sucursal | ✅ (tarjetas de ejemplo sin precios) |
| Catálogo con buscador, filtros por departamento / promoción / destacados / nuevos, consulta por WhatsApp | ✅ (catálogo de muestra) |
| Sucursales con tarjetas y mapa | ✅ (datos por confirmar) |
| Mayoreo con formulario de cotización | ✅ |
| Nosotros: misión, visión y valores | ✅ |
| Bolsa de trabajo con postulación y CV opcional | ✅ |
| Portal de proveedores | ✅ |
| Preguntas frecuentes y botón flotante de WhatsApp | ✅ |
| Pie de página, aviso de privacidad y términos (borradores) | ✅ |
| SEO local (metadatos, Open Graph, JSON‑LD, sitemap, robots) | ✅ |
| Google Analytics 4 (opcional por variable) | ✅ |
| Mi RIXO y panel administrativo | 🧱 Estructura y roles definidos; implementación en etapas 2–3 |

## Cómo se actualiza el contenido (sin tocar código)

1. Crea una hoja de Google Sheets por tipo de contenido usando las columnas de `docs/plantillas-sheets/`.
2. En cada hoja: **Archivo → Compartir → Publicar en la web → CSV**.
3. Pega cada URL en `.env.local` (`NEXT_PUBLIC_SHEET_OFFERS_CSV`, etc.) y publica.

A partir de ahí, cada visitante ve los datos actuales de la hoja. Si la hoja falla, el sitio usa los archivos de `data/` como respaldo.

- **Ofertas**: solo se muestran las vigentes (`vigencia_inicio`/`vigencia_fin`) y únicamente las modalidades de precio con valor (pieza, kg, ¼ kg, paquete).
- **Sucursales**: agregar una fila crea una tarjeta nueva; `activa = no` la oculta.
- **Departamentos válidos**: `cremeria`, `abarrotes`, `chiles-semillas`, `plasticos-desechables`, `bebidas`, `consumo-cotidiano`, `temporada`.
- **Fotografías**: WebP con fondo blanco, idealmente 800×800 px. Pon la URL en la columna `imagen` / `foto`.

> Las hojas publicadas son públicas: **nunca** pongas en ellas datos internos (costos, ventas, nómina).

## Formularios

Cotización, postulación y proveedores se validan en el navegador y se envían a un **Google Apps Script** (`docs/google-apps-script.gs`) que guarda en una hoja **privada** y sube CV/catálogos a una carpeta **privada** de Drive. Incluyen campo trampa anti‑spam, límite por hora y protección contra inyección de fórmulas.

Mientras `NEXT_PUBLIC_FORMS_ENDPOINT` no esté configurado, los formularios **no simulan** un envío: ofrecen mandar la misma información por WhatsApp.

## Contenido de ejemplo

`NEXT_PUBLIC_SHOW_DEMO=true` muestra ofertas y catálogo de muestra, claramente marcados como «Ejemplo», y **sin precios** (se muestran como `$ ––.––`). Cámbialo a `false` al cargar información real.

## Estructura

```
app/                 páginas (inicio, aviso de privacidad, términos, mi-rixo, admin)
components/sections  secciones de la página
components/forms     kit de formularios (validación, anti-spam, envío)
components/ui        piezas reutilizables
data/                datos locales de respaldo (JSON)
lib/                 configuración, integración con Sheets, permisos, utilidades
docs/                Apps Script, plantillas de hojas, arquitectura y datos pendientes
```

Ver también `docs/ARQUITECTURA.md` y `docs/DATOS-PENDIENTES.md`.
