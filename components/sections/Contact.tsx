"use client";
import { useState } from "react";
import { ChevronDown, Clock, Mail, MessageCircle, PackageSearch } from "lucide-react";
import { faq } from "@/data/faq";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { Consent, Field, FileField, Select, SmartForm, TextArea } from "../forms/FormKit";
import { Pending } from "../ui/Pending";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faq.map((f, k) => {
        const isOpen = open === k;
        return (
          <div key={f.q}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${k}`} onClick={() => setOpen(isOpen ? null : k)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-semibold text-navy hover:text-blue">
                {f.q}
                <ChevronDown className={`size-5 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-${k}`} hidden={!isOpen} className="px-5 pb-5 text-sm text-muted">{f.a}</div>
          </div>
        );
      })}
    </div>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-titulo">
      <div className="container-x">
        <div id="contacto-titulo"><SectionHeading eyebrow="Atención al cliente" title="¿En qué podemos ayudarte?" text="Resolvemos tus dudas, recibimos tus comentarios y atendemos a proveedores interesados en trabajar con RIXO." /></div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <a href={waLink("Hola RIXO, tengo una pregunta.")} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
            <span className="flex size-12 items-center justify-center rounded-xl bg-[#25D366] text-white"><WhatsAppIcon /></span>
            <span><span className="block font-semibold text-navy">WhatsApp</span><span className="text-sm text-muted">{site.whatsapp ? "Escríbenos, te respondemos pronto" : <Pending>Número oficial por confirmar</Pending>}</span></span>
          </a>
          <div className="card flex items-center gap-4 p-5">
            <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue"><Clock aria-hidden="true" /></span>
            <span><span className="block font-semibold text-navy">Horario</span><span className="text-sm text-muted">8:00 a. m. a 9:00 p. m.</span></span>
          </div>
          <div className="card flex items-center gap-4 p-5">
            <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue"><Mail aria-hidden="true" /></span>
            <span><span className="block font-semibold text-navy">Correo</span><span className="text-sm text-muted">{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Pending>Correo por confirmar</Pending>}</span></span>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 text-2xl font-bold"><MessageCircle className="text-blue" aria-hidden="true" /> Preguntas frecuentes</h3>
            <div className="mt-6"><Faq /></div>
          </div>

          <div id="proveedores" className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-2xl font-bold"><PackageSearch className="text-blue" aria-hidden="true" /> Portal de proveedores</h3>
            <p className="mt-1 mb-6 text-sm text-muted">¿Quieres que tus productos estén en RIXO? Envíanos tu propuesta comercial.</p>
            <SmartForm
              type="proveedor"
              fileField="catalogo"
              submitLabel="Enviar propuesta"
              successText="El área de compras revisará tu propuesta y te contactará."
              toWhatsApp={(d) =>
                `Hola RIXO, soy proveedor y quiero presentar una propuesta.\n• Empresa: ${d.empresa}\n• Representante: ${d.representante}\n• Teléfono: ${d.telefono}\n• Correo: ${d.correo}\n• Categoría: ${d.categoria}\n• Propuesta: ${d.propuesta}`
              }
            >
              <Field name="empresa" label="Nombre de la empresa" required autoComplete="organization" />
              <Field name="representante" label="Nombre del representante" required autoComplete="name" />
              <Field name="telefono" label="Teléfono" type="tel" required autoComplete="tel" inputMode="tel" />
              <Field name="correo" label="Correo electrónico" type="email" required autoComplete="email" />
              <Select name="categoria" label="Categoría de productos" required full options={["Cremería y lácteos", "Abarrotes", "Chiles y semillas", "Plásticos y desechables", "Bebidas", "Limpieza e higiene", "Productos de temporada", "Otra"]} />
              <TextArea name="propuesta" label="Descripción de la propuesta" required />
              <FileField name="catalogo" label="Catálogo comercial" accept=".pdf,.xls,.xlsx,image/*" />
              <Consent />
            </SmartForm>
          </div>
        </div>
      </div>
    </section>
  );
}
