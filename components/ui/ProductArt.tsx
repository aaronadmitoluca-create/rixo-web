import { CupSoda, Gift, Milk, Package, ShoppingBasket, Sparkles, Wheat } from "lucide-react";
import type { DepartmentId } from "@/lib/types";

const icons: Record<DepartmentId, typeof Milk> = {
  cremeria: Milk,
  abarrotes: Package,
  "chiles-semillas": Wheat,
  "plasticos-desechables": ShoppingBasket,
  bebidas: CupSoda,
  "consumo-cotidiano": Sparkles,
  temporada: Gift,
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
  const Icon = icons[department] ?? Package;
  return (
    <div className={`${h} relative flex w-full items-center justify-center rounded-xl bg-mist`} role="img" aria-label={`${name} (fotografía próximamente)`}>
      <Icon className="size-12 text-navy/35" strokeWidth={1.3} aria-hidden="true" />
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] text-muted">Foto próximamente</span>
    </div>
  );
}
