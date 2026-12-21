# Arquitectura y etapas

## Etapa 1 · Sitio público (este repositorio)
- Next.js exportado como estático. Sin servidor ni base de datos: no hay datos privados que proteger aquí.
- Contenido editable desde Google Sheets (lectura de CSV publicado).
- Formularios → Google Apps Script → Sheets/Drive privados.
- Carrito, pedidos en línea y recolección en sucursal: banderas en `lib/site.ts → features`, todas en `false`. **Los pagos en línea no se activarán sin autorización de la empresa.**

## Etapa 2 · Mi RIXO (portal de colaboradores)
Aplicación **separada** (p. ej. `mi.rixo.mx`), recomendada con:
- Next.js con servidor + **Supabase** (Auth + PostgreSQL con Row Level Security) o Firebase (Auth + Firestore con reglas).
- Inicio de sesión con contraseña + verificación, sesiones con cookies `HttpOnly`/`Secure`.
- Permisos verificados **en el servidor y en la base de datos** según `lib/permissions.ts` (rol × módulo × alcance: propio / sucursal / todo).
- Primeros módulos: entradas y salidas, horarios, comunicados, manuales, calendario, capacitaciones.

## Etapa 3 · Panel administrativo y módulos sensibles
- Nómina, bonos, comisiones, metas, inventarios, mermas, pedidos por sucursal, precios.
- Panel para productos, ofertas, sucursales, banners, vacantes, solicitudes, usuarios y estadísticas (ver `/admin`).
- Migración opcional de Google Sheets a la base de datos, manteniendo exportación a Sheets.
- Registros de auditoría de cambios en precios y permisos.

## Etapa 4 · Comercio electrónico e integraciones
- Carrito, pedidos y recolección en sucursal.
- **SICAR X**: solo si el proveedor ofrece una API o exportación autorizada. Flujo sugerido: exportación programada de precios/existencias → servicio intermedio → base de datos → sitio. No se ha implementado ninguna conexión.

## Seguridad y datos personales
- El sitio público nunca muestra nómina, ventas, inventarios ni datos personales.
- Las hojas publicadas como CSV son públicas: solo contenido de catálogo.
- Solicitudes y CV en hoja/carpeta privadas, compartidas solo con responsables.
- HTTPS lo proporciona el hosting.
