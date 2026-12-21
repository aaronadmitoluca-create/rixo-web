import type { Metadata } from "next";
import { FileSpreadsheet, Lock } from "lucide-react";
import { SubpageShell } from "@/components/sections/SubpageShell";

export const metadata: Metadata = { title: "Panel administrativo", robots: { index: false, follow: false } };

const items = [
  { name: "Productos y precios", now: "Hoja «Productos» en Google Sheets", later: "Panel + sincronización con SICAR X (si existe API autorizada)" },
  { name: "Promociones", now: "Hoja «Ofertas» en Google Sheets (vigencia y sucursales)", later: "Panel con calendario de promociones" },
  { name: "Sucursales", now: "Hoja «Sucursales»: agregar una fila crea una tarjeta nueva", later: "Panel con mapa y fotografías" },
  { name: "Banners", now: "Hoja «Banners»", later: "Panel con programación por fechas" },
  { name: "Vacantes", now: "Hoja «Vacantes»", later: "Panel de reclutamiento" },
  { name: "Solicitudes de empleo", now: "Hoja privada «Postulaciones» + CV en carpeta privada de Drive", later: "Panel con estatus por candidato" },
  { name: "Cotizaciones de mayoreo", now: "Hoja privada «Cotizaciones»", later: "Panel con seguimiento comercial" },
  { name: "Proveedores", now: "Hoja privada «Proveedores» + catálogos en Drive", later: "Panel de compras" },
  { name: "Usuarios y permisos", now: "—", later: "Gestión de roles (ver lib/permissions.ts)" },
  { name: "Comunicados internos", now: "—", later: "Módulo de Mi RIXO" },
  { name: "Fotografías", now: "Carpeta pública de Drive o /public/img (WebP)", later: "Biblioteca de medios" },
  { name: "Estadísticas de visitas", now: "Google Analytics 4", later: "Resumen dentro del panel" },
];

export default function Admin() {
  return (
    <SubpageShell title="Panel administrativo" eyebrow="Uso interno">
      <div className="card p-6 sm:p-8">
        <p className="flex items-start gap-2 text-sm text-muted"><Lock className="mt-0.5 size-4 shrink-0 text-navy" aria-hidden="true" />
          El panel con inicio de sesión se construirá en una etapa posterior. Mientras tanto, el contenido del sitio se administra desde Google Sheets, sin modificar el código.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-line text-xs text-muted uppercase"><th className="py-2 pr-4">Contenido</th><th className="py-2 pr-4">Cómo se administra hoy</th><th className="py-2">Etapa posterior</th></tr></thead>
            <tbody className="divide-y divide-line">
              {items.map((i) => (
                <tr key={i.name}><td className="py-3 pr-4 font-medium text-navy">{i.name}</td><td className="py-3 pr-4"><span className="inline-flex items-center gap-1.5"><FileSpreadsheet className="size-4 text-leaf" aria-hidden="true" />{i.now}</span></td><td className="py-3 text-muted">{i.later}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SubpageShell>
  );
}
