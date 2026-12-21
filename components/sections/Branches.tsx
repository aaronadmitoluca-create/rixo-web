"use client";
import { Clock, MapPin, Navigation, Phone, Store } from "lucide-react";
import { useBranches } from "@/lib/data";
import { site } from "@/lib/site";
import type { Branch } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { Pending } from "../ui/Pending";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const areaMap = "https://www.google.com/maps?q=San+Mateo+Atenco,+Estado+de+M%C3%A9xico&z=14&output=embed";

function BranchCard({ b }: { b: Branch }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      {b.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={b.photo} alt={`Fachada de ${b.name}`} loading="lazy" className="h-44 w-full object-cover" />
      ) : (
        <div className="flex h-44 flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy to-navy-700 text-white/80" role="img" aria-label={`Fotografía de ${b.name} pendiente`}>
          <Store className="size-10" strokeWidth={1.4} aria-hidden="true" />
          <span className="text-xs">Fotografía de fachada próximamente</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold">{b.name}</h3>
        {b.zone && <p className="text-sm font-medium text-blue">{b.zone}</p>}
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex gap-2"><dt><MapPin className="size-4 text-muted" aria-label="Dirección" /></dt><dd>{b.address ?? <Pending>Dirección por confirmar</Pending>}</dd></div>
          <div className="flex gap-2"><dt><Clock className="size-4 text-muted" aria-label="Horario" /></dt><dd>{b.hours}<span className="block text-xs text-muted">{site.hoursNote}</span></dd></div>
          <div className="flex gap-2"><dt><Phone className="size-4 text-muted" aria-label="Teléfono" /></dt><dd>{b.phone ? <a className="font-medium text-navy hover:text-blue" href={`tel:${b.phone}`}>{b.phone}</a> : <Pending>Teléfono por confirmar</Pending>}</dd></div>
        </dl>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <a href={waLink(`Hola ${b.name}, me gustaría hacer una consulta.`, b.whatsapp ?? site.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-wa !px-2 !py-2.5 text-xs whitespace-nowrap">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
          {b.mapsUrl ? (
            <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-navy !px-2 !py-2.5 text-xs whitespace-nowrap"><Navigation className="size-4" aria-hidden="true" /> Cómo llegar</a>
          ) : (
            <button type="button" disabled className="btn-outline !px-2 !py-2.5 text-xs whitespace-nowrap" title="Ubicación pendiente de confirmar"><Navigation className="size-4" aria-hidden="true" /> Cómo llegar</button>
          )}
        </div>
        {b.embedUrl && (
          <iframe title={`Mapa de ${b.name}`} src={b.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-40 w-full rounded-xl border-0" />
        )}
      </div>
    </article>
  );
}

export function Branches() {
  const { data: branches } = useBranches();
  return (
    <section id="sucursales" className="section bg-mist" aria-labelledby="sucursales-titulo">
      <div className="container-x">
        <div id="sucursales-titulo">
          <SectionHeading eyebrow="Nuestras sucursales" title="Hay un RIXO cerca de ti" text={`Visítanos en cualquiera de nuestras ${branches.length} sucursales en ${site.city}. ${site.defaultHours}.`.replace("..", ".")} />
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {branches.map((b, k) => <Reveal as="li" key={b.id} delay={k * 70}><BranchCard b={b} /></Reveal>)}
        </ul>
        <Reveal className="card mt-8 overflow-hidden">
          <div className="flex flex-col gap-1 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold">Mapa de sucursales</h3>
            {!site.generalMapEmbedUrl && <p className="text-xs text-muted">Se mostrará la ubicación exacta de cada tienda cuando se confirmen las direcciones oficiales.</p>}
          </div>
          <iframe title={site.generalMapEmbedUrl ? "Mapa general de sucursales RIXO" : "Mapa de San Mateo Atenco"} src={site.generalMapEmbedUrl || areaMap} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0 sm:h-96" />
        </Reveal>
      </div>
    </section>
  );
}
