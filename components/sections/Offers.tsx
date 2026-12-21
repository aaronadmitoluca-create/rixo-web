"use client";
import { useMemo, useState } from "react";
import { CalendarDays, Info, Store } from "lucide-react";
import { useBranches, useOffers } from "@/lib/data";
import { departmentLabel } from "@/lib/departments";
import { formatDate, isCurrent, money } from "@/lib/format";
import type { Branch, Offer, OfferTag } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { ProductArt } from "../ui/ProductArt";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const tagStyle: Record<OfferTag, string> = {
  "Oferta de la semana": "bg-promo text-white",
  "Precio especial": "bg-sun text-navy",
  "Precio de mayoreo": "bg-navy text-white",
  "¡Llévate 2 y paga menos!": "bg-blue text-white",
  "Producto de temporada": "bg-[#c2307a] text-white",
};

/** Precio: en tarjetas de ejemplo nunca se muestra una cifra, para no publicar precios ficticios. */
function Price({ value, demo, className = "" }: { value: number; demo: boolean; className?: string }) {
  return <span className={className}>{demo ? "$ ––.––" : money(value)}</span>;
}

function OfferCard({ o, branches }: { o: Offer; branches: Branch[] }) {
  const modes = [
    { label: "Por pieza", v: o.perPiece },
    { label: "Por kilogramo", v: o.perKg },
    { label: "Por ¼ kg", v: o.perQuarterKg },
    { label: o.packageDescription ? `Paquete · ${o.packageDescription}` : "Por paquete", v: o.perPackage },
  ].filter((m) => m.v !== null) as { label: string; v: number }[];
  const where = o.branches === "todas" ? "Todas las sucursales" : o.branches.map((id) => branches.find((b) => b.id === id)?.name ?? id).join(", ");

  return (
    <article className="card relative flex h-full flex-col overflow-hidden p-4 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lift">
      {o.demo && <span className="absolute top-3 right-3 z-10 chip bg-sun/20 text-[#8a6100] ring-1 ring-sun">Ejemplo</span>}
      <span className={`absolute top-3 left-3 z-10 chip ${tagStyle[o.tag] ?? "bg-blue text-white"}`}>{o.tag}</span>
      <ProductArt department={o.department} image={o.image} name={o.name} />
      <p className="mt-4 text-xs font-medium text-muted">{departmentLabel(o.department)}</p>
      <h3 className="text-lg font-semibold">{o.name}</h3>

      {(o.promoPrice !== null || o.regularPrice !== null) && (
        <div className="mt-2 flex items-baseline gap-2">
          {o.promoPrice !== null && <Price value={o.promoPrice} demo={o.demo} className="font-display text-2xl font-bold text-promo" />}
          {o.regularPrice !== null && (
            <span className="text-sm text-muted">
              {o.promoPrice !== null ? <>Antes <s><Price value={o.regularPrice} demo={o.demo} /></s></> : <>Precio regular <Price value={o.regularPrice} demo={o.demo} /></>}
            </span>
          )}
        </div>
      )}

      {modes.length > 0 && (
        <dl className="mt-3 divide-y divide-line rounded-xl bg-mist px-3 text-sm">
          {modes.map((m) => (
            <div key={m.label} className="flex justify-between gap-3 py-2">
              <dt className="text-muted">{m.label}</dt>
              <dd className="font-semibold whitespace-nowrap text-navy"><Price value={m.v} demo={o.demo} /></dd>
            </div>
          ))}
        </dl>
      )}

      {o.quantityPromo && <p className="mt-3 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue">{o.quantityPromo}</p>}

      <div className="mt-auto space-y-1.5 pt-4 text-xs text-muted">
        <p className="flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden="true" />
          {o.validTo ? <>Vigencia: {o.validFrom ? `${formatDate(o.validFrom)} al ` : "hasta el "}{formatDate(o.validTo)}</> : o.demo ? "Vigencia por publicar" : "Hasta agotar existencias"}
        </p>
        <p className="flex items-center gap-1.5"><Store className="size-3.5" aria-hidden="true" /> {where}</p>
      </div>
      <a href={waLink(`Hola RIXO, quiero información sobre la oferta: ${o.name}.`)} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 w-full !py-2.5">
        <WhatsAppIcon className="size-4 text-[#25D366]" /> Preguntar disponibilidad
      </a>
    </article>
  );
}

export function Offers() {
  const { data: offers, source } = useOffers();
  const { data: branches } = useBranches();
  const [branch, setBranch] = useState("todas");

  const visible = useMemo(
    () =>
      offers
        .filter((o) => o.demo || isCurrent(o.validFrom, o.validTo))
        .filter((o) => branch === "todas" || o.branches === "todas" || o.branches.includes(branch)),
    [offers, branch],
  );
  const hasDemo = visible.some((o) => o.demo);

  return (
    <section id="ofertas" className="section bg-mist" aria-labelledby="ofertas-titulo">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div id="ofertas-titulo"><SectionHeading eyebrow="Promociones semanales" title="Ofertas de la semana" text="Aprovecha precios especiales en menudeo y mayoreo. Consulta la disponibilidad en tu sucursal." /></div>
          <label className="w-full md:w-64">
            <span className="label">Ver ofertas de</span>
            <select className="input" value={branch} onChange={(e) => setBranch(e.target.value)}>
              <option value="todas">Todas las sucursales</option>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </label>
        </div>

        {hasDemo && (
          <p className="mt-8 flex items-start gap-2 rounded-xl border border-sun bg-sun/10 p-4 text-sm text-[#6b4b00]">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span><strong>Tarjetas de ejemplo.</strong> Muestran el formato de las promociones; no son precios ni ofertas reales. Las ofertas oficiales se publicarán desde la hoja de cálculo de RIXO.</span>
          </p>
        )}

        {visible.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((o, k) => (
              <Reveal as="li" key={o.id} delay={(k % 4) * 60}><OfferCard o={o} branches={branches} /></Reveal>
            ))}
          </ul>
        ) : (
          <p className="card mt-8 p-8 text-center text-muted">Pronto publicaremos nuevas ofertas para esta sucursal.</p>
        )}
        <p className="sr-only">Fuente de datos: {source === "sheet" ? "hoja de cálculo" : "archivo local"}</p>
      </div>
    </section>
  );
}
