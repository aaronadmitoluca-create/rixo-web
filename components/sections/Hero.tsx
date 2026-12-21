import { ArrowRight, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { localBranches } from "@/lib/local-data";
import { withBase } from "@/lib/paths";
import { BannerCarousel } from "./BannerCarousel";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-navy pt-[72px] text-white">
      {/* Un solo campo de color que pasa del azul marino al azul del logotipo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,var(--color-navy)_0%,var(--color-navy)_45%,#0a3fb8_75%,var(--color-blue)_100%)] max-lg:bg-[linear-gradient(180deg,var(--color-navy)_0%,var(--color-navy)_55%,#0a3fb8_100%)]" />
      <div className="container-x relative grid items-center gap-10 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div>
          <h1 className="text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
            Todo lo que necesitas, al mejor precio.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            En RIXO encuentras calidad, variedad y precios que hacen rendir tus compras. Descubre nuestras tiendas y disfruta de grandes beneficios en menudeo y mayoreo.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#ofertas" className="btn bg-white px-6 text-base text-navy hover:bg-blue-50">Ver ofertas <ArrowRight className="size-4" aria-hidden="true" /></a>
            <a href="#sucursales" className="btn-ghost-light px-6 text-base"><MapPin className="size-4" aria-hidden="true" /> Encuentra tu sucursal</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[560px]">
          {/* El logotipo oficial es la pieza central: se muestra completo, sin recortar */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/img/logo-rixo-sticker.webp")} alt="Logotipo de RIXO" width={1760} height={696} fetchPriority="high" className="w-full -rotate-3 drop-shadow-[0_24px_40px_rgb(0_0_0/0.35)]" />
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <dl className="container-x grid grid-cols-2 gap-y-5 py-6 text-sm sm:grid-cols-4">
          <div><dt className="text-white/60">Sucursales</dt><dd className="font-display text-xl font-semibold">{localBranches.length} en {site.city}</dd></div>
          <div><dt className="text-white/60">Venta</dt><dd className="font-display text-xl font-semibold">Menudeo y mayoreo</dd></div>
          <div><dt className="text-white/60">Horario habitual</dt><dd className="font-display text-xl font-semibold">8 a. m. a 9 p. m.</dd></div>
          <div><dt className="text-white/60">Pedidos y dudas</dt><dd className="font-display text-xl font-semibold">Por WhatsApp</dd></div>
        </dl>
      </div>
    </section>
  );
}

/** Franja de avisos bajo el hero (promociones, temporadas y novedades). */
export function Announcements() {
  return (
    <div className="bg-mist pt-8">
      <div className="container-x"><BannerCarousel /></div>
    </div>
  );
}
