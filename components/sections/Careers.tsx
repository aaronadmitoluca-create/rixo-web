"use client";
import { Briefcase, Clock, MapPin } from "lucide-react";
import { useBranches, useVacancies } from "@/lib/data";
import { Consent, Field, FileField, Select, SmartForm, TextArea } from "../forms/FormKit";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Careers() {
  const { data: vacancies } = useVacancies();
  const { data: branches } = useBranches();
  return (
    <section id="vacantes" className="section bg-mist" aria-labelledby="vacantes-titulo">
      <div className="container-x">
        <div id="vacantes-titulo"><SectionHeading eyebrow="Bolsa de trabajo" title="Únete al equipo RIXO" text="Buscamos personas responsables y con ganas de crecer. Conoce los puestos y postúlate en minutos." /></div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <ul className="grid content-start gap-3">
            {vacancies.map((v, k) => (
              <Reveal as="li" key={v.id} delay={k * 50} className="card flex gap-4 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue"><Briefcase className="size-5" aria-hidden="true" /></span>
                <div>
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{v.description}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="flex items-center gap-1"><MapPin className="size-3.5" aria-hidden="true" /> {v.branch ?? "Sucursal por definir"}</span>
                    <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" /> {v.schedule ?? "Horario a convenir"}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold">Postúlate</h3>
            <p className="mt-1 mb-6 text-sm text-muted">Tu información solo la verá el personal de contratación de RIXO.</p>
            <SmartForm
              type="vacante"
              fileField="cv"
              submitLabel="Enviar postulación"
              successText="El equipo de contratación revisará tu solicitud y te llamará si tu perfil coincide."
              toWhatsApp={(d) =>
                `Hola RIXO, quiero postularme.\n• Nombre: ${d.nombre}\n• Teléfono: ${d.telefono}\n• Puesto: ${d.puesto}\n• Disponibilidad: ${d.disponibilidad}\n• Sucursal: ${d.sucursal}\n• Experiencia: ${d.experiencia || "—"}`
              }
            >
              <Field name="nombre" label="Nombre completo" required autoComplete="name" full />
              <Field name="telefono" label="Teléfono" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10 dígitos" />
              <Select name="puesto" label="Puesto de interés" required options={[...vacancies.map((v) => v.title), "Otro"]} />
              <Select name="disponibilidad" label="Disponibilidad de horario" required options={["Tiempo completo", "Medio tiempo (mañana)", "Medio tiempo (tarde)", "Fines de semana", "Flexible"]} />
              <Select name="sucursal" label="Sucursal de preferencia" required options={[...branches.map((b) => b.name), "Cualquiera"]} />
              <TextArea name="experiencia" label="Experiencia laboral" placeholder="Cuéntanos brevemente dónde has trabajado y qué hacías" />
              <FileField name="cv" label="Currículum" accept=".pdf,.doc,.docx,image/*" />
              <Consent />
            </SmartForm>
          </div>
        </div>
      </div>
    </section>
  );
}
