"use client";
import { CalendarHeart, ChefHat, Soup, Store, Truck, Utensils, UtensilsCrossed } from "lucide-react";
import { useBranches } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";
import { Field, Select, SmartForm, TextArea } from "../forms/FormKit";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const audience = [
  { Icon: Utensils, label: "Restaurantes" },
  { Icon: Soup, label: "Cocinas económicas" },
  { Icon: UtensilsCrossed, label: "Taquerías" },
  { Icon: ChefHat, label: "Negocios de comida" },
  { Icon: Truck, label: "Comerciantes" },
  { Icon: CalendarHeart, label: "Organizadores de eventos" },
  { Icon: Store, label: "Pequeñas tiendas" },
];

export function Wholesale() {
  const { data: branches } = useBranches();
  return (
    <section id="mayoreo" className="section relative overflow-hidden bg-navy text-white" aria-labelledby="mayoreo-titulo">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 size-[480px] rounded-full bg-blue/25 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <div id="mayoreo-titulo"><SectionHeading light eyebrow="Ventas al mayoreo" title="Haz crecer tu negocio con RIXO" text="Surte tu negocio con precios de mayoreo en cremería, abarrotes, chiles, semillas, desechables y bebidas. Cuéntanos qué necesitas y te enviamos una cotización." /></div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {audience.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-xl bg-white/8 px-3 py-3 text-sm ring-1 ring-white/10">
                <Icon className="size-5 shrink-0 text-blue-50" aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
          <a href={waLink("Hola RIXO, quiero solicitar una cotización de mayoreo para mi negocio.")} target="_blank" rel="noopener noreferrer" className="btn-wa mt-8 px-6 text-base">
            <WhatsAppIcon /> Cotizar por WhatsApp
          </a>
        </div>

        <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
          <h3 className="text-xl font-bold">Solicita tu cotización</h3>
          <p className="mt-1 mb-6 text-sm text-muted">Te contactaremos para confirmar precios y disponibilidad.</p>
          <SmartForm
            type="mayoreo"
            submitLabel="Enviar solicitud de cotización"
            successText="Un asesor de RIXO te contactará para darte tu cotización."
            toWhatsApp={(d) =>
              `Hola RIXO, solicito cotización de mayoreo.\n• Nombre: ${d.nombre}\n• Negocio: ${d.negocio}\n• Teléfono: ${d.telefono}\n• Productos: ${d.productos}\n• Cantidades: ${d.cantidades || "—"}\n• Sucursal: ${d.sucursal}\n• Comentarios: ${d.comentarios || "—"}`
            }
          >
            <Field name="nombre" label="Nombre" required autoComplete="name" />
            <Field name="negocio" label="Nombre del negocio" required autoComplete="organization" />
            <Field name="telefono" label="Teléfono" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10 dígitos" />
            <Select name="sucursal" label="Sucursal de preferencia" required options={[...branches.map((b) => b.name), "Cualquiera"]} />
            <TextArea name="productos" label="Productos de interés" required placeholder="Ej. queso Oaxaca, crema, vasos #8…" />
            <TextArea name="cantidades" label="Cantidades aproximadas" placeholder="Ej. 10 kg por semana" />
            <TextArea name="comentarios" label="Comentarios adicionales" />
          </SmartForm>
        </div>
      </div>
    </section>
  );
}
