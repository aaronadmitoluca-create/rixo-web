import { ArrowRight, MapPin, Clock, Store } from "lucide-react";
import { CupSoda, Milk, Package, Wheat } from "lucide-react";
import { site } from "@/lib/site";
import { localBranches } from "@/lib/local-data";
import { BannerCarousel } from "./BannerCarousel";

const tiles = [
  { label: "Cremería", sub: "Quesos, cremas y embutidos", Icon: Milk, cls: "bg-[#fff6e0] text-[#b07800] col-span-2 row-span-2", big: true },
  { label: "Abarrotes", sub: "Tu despensa completa", Icon: Package, cls: "bg-blue-50 text-blue" },
  { label: "Chiles y semillas", sub: "A granel", Icon: Wheat, cls: "bg-[#ffeceb] text-promo" },
  { label: "Bebidas", sub: "Frías y para llevar", Icon: CupSoda, cls: "bg-[#e7f8f0] text-leaf col-span-4" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-mist pt-[72px]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-blue/10 blur-3xl" />
      <div className="container-x grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="chip bg-white text-navy shadow-soft">
            <Store className="size-3.5 text-blue" aria-hidden="true" /> Cremerías y minisúper · {site.city}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Todo lo que necesitas, <span className="text-blue">al mejor precio.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            En RIXO encuentras calidad, variedad y precios que hacen rendir tus compras. Descubre nuestras tiendas y disfruta de grandes beneficios en menudeo y mayoreo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ofertas" className="btn-primary px-6 text-base">Ver ofertas <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href="#sucursales" className="btn-outline px-6 text-base"><MapPin className="size-4" aria-hidden="true" /> Encuentra tu sucursal</a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            <div><dt className="text-muted">Sucursales</dt><dd className="font-display text-2xl font-bold text-navy">{localBranches.length}</dd></div>
            <div><dt className="text-muted">Venta</dt><dd className="font-display text-base font-bold text-navy">Menudeo y mayoreo</dd></div>
            <div><dt className="flex items-center gap-1 text-muted"><Clock className="size-3.5" aria-hidden="true" /> Horario</dt><dd className="font-display text-base font-bold text-navy">8 a. m. – 9 p. m.</dd></div>
          </dl>
        </div>

        <div className="relative">
          <div className="grid grid-cols-4 gap-3 sm:gap-4" aria-label="Departamentos de RIXO">
            {tiles.map(({ label, sub, Icon, cls, big }) => (
              <div key={label} className={`flex flex-col justify-between rounded-3xl p-5 shadow-soft ${cls} ${big ? "min-h-[260px]" : "min-h-[124px]"} ${label === "Abarrotes" || label === "Chiles y semillas" ? "col-span-2" : ""}`}>
                <Icon className={big ? "size-20" : "size-9"} strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <p className={`font-display font-bold text-navy ${big ? "text-2xl" : "text-base"}`}>{label}</p>
                  <p className="text-xs text-ink/70">{sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute -bottom-5 right-5 hidden rounded-2xl bg-navy px-4 py-3 text-white shadow-lift sm:block">
            <p className="text-xs text-white/70">Calidad y ahorro</p>
            <p className="font-display font-bold">cerca de ti</p>
          </div>
        </div>
      </div>
      <div className="container-x pb-14">
        <BannerCarousel />
      </div>
    </section>
  );
}
