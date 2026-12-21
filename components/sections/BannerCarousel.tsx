"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Megaphone } from "lucide-react";
import { useBanners } from "@/lib/data";

const tones = {
  navy: "bg-navy text-white",
  blue: "bg-blue text-white",
  light: "bg-white text-ink border border-line",
};

/** Banner dinámico de promociones, temporadas y novedades (editable desde data/banners.json o Google Sheets). */
export function BannerCarousel() {
  const { data: banners } = useBanners();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = banners.length;

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => clearInterval(t);
  }, [paused, n]);

  if (!n) return null;
  const b = banners[i % n];
  const light = b.tone === "light";

  return (
    <div
      className={`relative overflow-hidden rounded-3xl shadow-soft transition-colors ${tones[b.tone]}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Avisos y promociones"
    >
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8" aria-live="polite">
        <span className={`hidden size-14 shrink-0 items-center justify-center rounded-2xl sm:flex ${light ? "bg-blue-50 text-blue" : "bg-white/15"}`}>
          <Megaphone aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className={`text-xs font-bold tracking-[0.14em] uppercase ${light ? "text-blue" : "text-white/75"}`}>{b.eyebrow}</p>
          <p className={`mt-1 font-display text-xl font-bold sm:text-2xl ${light ? "text-navy" : "text-white"}`}>{b.title}</p>
          <p className={`mt-1 text-sm ${light ? "text-muted" : "text-white/80"}`}>{b.text}</p>
        </div>
        <a href={b.href} className={light ? "btn-primary" : "btn bg-white text-navy hover:bg-blue-50"}>{b.cta}</a>
      </div>
      {n > 1 && (
        <div className="flex items-center justify-between px-6 pb-5 sm:px-8">
          <div className="flex gap-1.5">
            {banners.map((x, k) => (
              <button key={x.id} type="button" onClick={() => setI(k)} aria-label={`Ver aviso ${k + 1} de ${n}`} aria-current={k === i % n}
                className={`h-2 rounded-full transition-all ${k === i % n ? "w-6" : "w-2 opacity-40"} ${light ? "bg-navy" : "bg-white"}`} />
            ))}
          </div>
          <div className="flex gap-1">
            <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Aviso anterior" className={`rounded-full p-1.5 ${light ? "hover:bg-mist" : "hover:bg-white/15"}`}><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Aviso siguiente" className={`rounded-full p-1.5 ${light ? "hover:bg-mist" : "hover:bg-white/15"}`}><ChevronRight className="size-5" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
