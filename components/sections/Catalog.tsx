"use client";
import { useEffect, useMemo, useState } from "react";
import { Info, Search, Sparkles, Star, Tag } from "lucide-react";
import { useProducts } from "@/lib/data";
import { departments, departmentLabel } from "@/lib/departments";
import { site } from "@/lib/site";
import type { DepartmentId, Product } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { ProductArt } from "../ui/ProductArt";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

type Flag = "todos" | "promo" | "destacados" | "nuevos";
const flags: { id: Flag; label: string; Icon?: typeof Tag }[] = [
  { id: "todos", label: "Todos" },
  { id: "promo", label: "En promoción", Icon: Tag },
  { id: "destacados", label: "Destacados", Icon: Star },
  { id: "nuevos", label: "Nuevos", Icon: Sparkles },
];

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card flex h-full flex-col p-3 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative">
        <ProductArt department={p.department} image={p.image} name={p.name} size="sm" />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {p.onPromo && <span className="chip bg-promo text-white">Promoción</span>}
          {p.isNew && <span className="chip bg-leaf text-white">Nuevo</span>}
        </div>
      </div>
      <p className="mt-3 text-[11px] font-medium text-muted">{departmentLabel(p.department)}</p>
      <h3 className="text-base leading-snug font-semibold">{p.name}</h3>
      {p.presentation && <p className="text-xs text-muted">{p.presentation}</p>}
      <div className="mt-auto pt-3">
        {/* Futuro: botón "Agregar al carrito" cuando site.features.cart = true */}
        <a href={waLink(`Hola RIXO, quiero consultar el precio y disponibilidad de: ${p.name}${p.presentation ? ` (${p.presentation})` : ""}.`)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full !px-3 !py-2 text-xs">
          <WhatsAppIcon className="size-4 text-[#25D366]" /> Consultar precio
        </a>
      </div>
    </article>
  );
}

export function Catalog() {
  const { data: products } = useProducts();
  const [q, setQ] = useState("");
  const [dep, setDep] = useState<DepartmentId | "todos">("todos");
  const [flag, setFlag] = useState<Flag>("todos");

  // Los accesos de "Compra por departamento" aplican el filtro al llegar aquí
  useEffect(() => {
    const on = (e: Event) => { setDep((e as CustomEvent<DepartmentId>).detail); setFlag("todos"); setQ(""); };
    window.addEventListener("rixo:departamento", on);
    return () => window.removeEventListener("rixo:departamento", on);
  }, []);

  const cats = departments.filter((d) => d.catalog);
  const results = useMemo(() => {
    const nq = normalize(q.trim());
    return products.filter(
      (p) =>
        (dep === "todos" || p.department === dep) &&
        (flag === "todos" || (flag === "promo" && p.onPromo) || (flag === "destacados" && p.featured) || (flag === "nuevos" && p.isNew)) &&
        (!nq || normalize(`${p.name} ${p.presentation ?? ""} ${departmentLabel(p.department)}`).includes(nq)),
    );
  }, [products, q, dep, flag]);

  return (
    <section id="productos" className="section" aria-labelledby="productos-titulo">
      <div className="container-x">
        <div id="productos-titulo">
          <SectionHeading eyebrow="Catálogo" title="Nuestros productos" text="Explora por departamento y consulta precios y disponibilidad directamente con tu sucursal." />
        </div>

        {products.some((p) => p.demo) && (
          <p className="mt-6 flex items-start gap-2 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
            Catálogo de muestra: los productos y fotografías definitivos se cargarán desde la hoja de productos de RIXO.
          </p>
        )}

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="relative block">
            <span className="sr-only">Buscar productos</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: queso, chile guajillo, vasos…" className="input !rounded-full !py-3 pl-12 text-base" />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
            {flags.map(({ id, label, Icon }) => (
              <button key={id} type="button" aria-pressed={flag === id} onClick={() => setFlag(id)}
                className={`chip !px-3.5 !py-2 text-sm transition ${flag === id ? "bg-navy text-white" : "bg-mist text-ink hover:bg-blue-50"}`}>
                {Icon && <Icon className="size-3.5" aria-hidden="true" />} {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 -mx-4 overflow-x-auto px-4 pb-2" role="group" aria-label="Filtrar por departamento">
          <div className="flex gap-2">
            {[{ id: "todos" as const, label: "Todos los departamentos" }, ...cats].map((d) => (
              <button key={d.id} type="button" aria-pressed={dep === d.id} onClick={() => setDep(d.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${dep === d.id ? "border-blue bg-blue text-white" : "border-line bg-white text-ink hover:border-blue hover:text-blue"}`}>
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? "producto" : "productos"}</p>
        {results.length ? (
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {results.map((p) => <li key={p.id}><ProductCard p={p} /></li>)}
          </ul>
        ) : (
          <div className="card mt-3 p-8 text-center">
            <p className="font-semibold text-navy">No encontramos “{q}”.</p>
            <p className="mt-1 text-sm text-muted">Pregúntanos: es posible que lo tengamos en tienda.</p>
            <a href={waLink(`Hola RIXO, ¿tienen ${q}?`)} target="_blank" rel="noopener noreferrer" className="btn-wa mt-4"><WhatsAppIcon className="size-4" /> Preguntar por WhatsApp</a>
          </div>
        )}

        {!site.features.cart && (
          <p className="mt-8 rounded-2xl bg-mist p-5 text-sm text-muted">
            <strong className="text-navy">Próximamente:</strong> lista de compras, pedidos en línea y recolección en sucursal. Por ahora, haz tu pedido por WhatsApp o visítanos.
          </p>
        )}
      </div>
    </section>
  );
}
