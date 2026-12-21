import { withBase } from "@/lib/paths";

export function Logo({ className = "h-10" }: { className?: string }) {
  // El logotipo oficial incluye su fondo azul marino; se respeta su proporción original (1840×740).
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={withBase("/img/logo-rixo-sm.webp")} alt="RIXO" width={740} height={298} className={`${className} w-auto rounded-lg`} />;
}
