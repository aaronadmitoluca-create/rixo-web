import { CupSoda, Gift, Milk, Package, ShoppingBasket, Sparkles, Wheat } from "lucide-react";
import type { DepartmentId } from "@/lib/types";

const art: Record<DepartmentId, { Icon: typeof Milk; tint: string; fg: string }> = {
  cremeria: { Icon: Milk, tint: "bg-[#fff6e0]", fg: "text-[#c98a00]" },
  abarrotes: { Icon: Package, tint: "bg-blue-50", fg: "text-blue" },
  "chiles-semillas": { Icon: Wheat, tint: "bg-[#ffeceb]", fg: "text-promo" },
  "plasticos-desechables": { Icon: ShoppingBasket, tint: "bg-[#eef0ff]", fg: "text-navy" },
  bebidas: { Icon: CupSoda, tint: "bg-[#e7f8f0]", fg: "text-leaf" },
  "consumo-cotidiano": { Icon: Sparkles, tint: "bg-mist", fg: "text-muted" },
  temporada: { Icon: Gift, tint: "bg-[#fdeef6]", fg: "text-[#c2307a]" },
};

/**
 * Imagen del producto. Si existe fotografía (WebP con fondo blanco) se muestra;
 * si no, una ilustración por departamento con el aviso "Foto próximamente".
 */
export function ProductArt({ department, image, name, size = "md" }: { department: DepartmentId; image: string | null; name: string; size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-32" : "h-44";
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt={name} loading="lazy" className={`${h} w-full rounded-xl bg-white object-contain p-3`} />;
  }
  const { Icon, tint, fg } = art[department] ?? art.abarrotes;
  return (
    <div className={`${h} relative flex w-full items-center justify-center rounded-xl ${tint}`} role="img" aria-label={`${name} (fotografía próximamente)`}>
      <Icon className={`size-14 ${fg}`} strokeWidth={1.4} aria-hidden="true" />
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-muted">Foto próximamente</span>
    </div>
  );
}
