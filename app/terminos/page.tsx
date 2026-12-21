import type { Metadata } from "next";
import { SubpageShell } from "@/components/sections/SubpageShell";

export const metadata: Metadata = { title: "Términos y condiciones", alternates: { canonical: "/terminos/" } };

export default function Terminos() {
  return (
    <SubpageShell title="Términos y condiciones" eyebrow="Uso del sitio">
      <div className="card space-y-5 p-6 text-sm leading-relaxed sm:p-10 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold">
        <p className="rounded-xl border border-sun bg-sun/10 p-4 text-[#6b4b00]"><strong>Borrador para revisión legal.</strong> Debe validarse antes de su publicación definitiva.</p>
        <h2>Precios y promociones</h2>
        <p>Los precios y promociones publicados son válidos únicamente durante la vigencia indicada, en las sucursales señaladas y hasta agotar existencias. Las fotografías son ilustrativas. RIXO puede corregir errores tipográficos de precios.</p>
        <h2>Disponibilidad</h2>
        <p>La disponibilidad de productos puede variar entre sucursales. Consulte por WhatsApp antes de su visita.</p>
        <h2>Cotizaciones de mayoreo</h2>
        <p>Las cotizaciones solicitadas por este sitio no constituyen una venta; se confirman directamente con el personal de RIXO.</p>
        <h2>Compras en línea</h2>
        <p>Actualmente este sitio no procesa pagos ni pedidos en línea.</p>
        <h2>Propiedad intelectual</h2>
        <p>El nombre y logotipo de RIXO, así como el contenido de este sitio, son propiedad de RIXO y no pueden usarse sin autorización.</p>
      </div>
    </SubpageShell>
  );
}
