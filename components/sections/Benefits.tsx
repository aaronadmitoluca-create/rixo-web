import { BadgePercent, HeartHandshake, Leaf, LayoutGrid, MapPinned, PackageOpen } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const items = [
  { Icon: BadgePercent, title: "Precios competitivos", text: "Precios pensados para que tus compras rindan más cada semana." },
  { Icon: PackageOpen, title: "Menudeo y mayoreo", text: "Compra por pieza, por kilo, por cuarto o por paquete, según lo que necesites." },
  { Icon: Leaf, title: "Calidad y frescura", text: "Cuidamos la rotación y conservación de nuestros productos de cremería." },
  { Icon: LayoutGrid, title: "Variedad de productos", text: "Cremería, abarrotes, chiles, semillas, desechables, bebidas y más." },
  { Icon: HeartHandshake, title: "Atención cercana", text: "Te atendemos como en la tienda de siempre, con trato amable y rápido." },
  { Icon: MapPinned, title: "Cerca de ti", text: "Sucursales en distintos puntos de San Mateo Atenco." },
];

export function Benefits() {
  return (
    <section aria-labelledby="beneficios-titulo" className="pt-16 pb-2 sm:pt-24">
      <div className="container-x">
        <div id="beneficios-titulo"><SectionHeading title="Por qué comprar en RIXO" /></div>
        <ul className="mt-12 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ Icon, title, text }, k) => (
            <Reveal as="li" key={title} delay={k * 40} className="flex gap-4">
              <Icon className="mt-0.5 size-7 shrink-0 text-blue" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
