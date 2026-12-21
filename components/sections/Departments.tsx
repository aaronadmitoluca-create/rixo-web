"use client";
import { CupSoda, Gift, Milk, Package, ShoppingBasket, Wheat } from "lucide-react";
import type { DepartmentId } from "@/lib/types";

const items: { id: DepartmentId; label: string; text: string; Icon: typeof Milk }[] = [
  { id: "cremeria", label: "Cremería", text: "Quesos, cremas y embutidos", Icon: Milk },
  { id: "abarrotes", label: "Abarrotes", text: "Lo básico de tu despensa", Icon: Package },
  { id: "chiles-semillas", label: "Chiles y semillas", text: "A granel, por kilo o cuarto", Icon: Wheat },
  { id: "plasticos-desechables", label: "Desechables", text: "Para tu negocio o evento", Icon: ShoppingBasket },
  { id: "bebidas", label: "Bebidas", text: "Refrescos, aguas y jugos", Icon: CupSoda },
  { id: "temporada", label: "Temporada", text: "Lo de cada fecha especial", Icon: Gift },
];

/** Accesos por departamento: llevan al catálogo con el filtro aplicado. */
export function Departments() {
  const go = (id: DepartmentId) => window.dispatchEvent(new CustomEvent("rixo:departamento", { detail: id }));
  return (
    <section aria-labelledby="departamentos-titulo" className="bg-mist pt-14 pb-4 sm:pt-20">
      <div className="container-x">
        <h2 id="departamentos-titulo" className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Compra por departamento</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {items.map(({ id, label, text, Icon }) => (
            <li key={id}>
              <a href="#productos" onClick={() => go(id)}
                className="group flex h-full flex-col gap-6 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-line transition-[box-shadow,transform] duration-200 ease-out hover:shadow-lift hover:ring-blue/30 active:scale-[0.98]">
                <Icon className="size-8 text-blue transition-transform duration-200 ease-out group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <span className="block font-display text-base font-semibold text-navy">{label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
