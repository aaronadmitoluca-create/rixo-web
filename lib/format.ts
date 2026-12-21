const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
export const money = (n: number) => mxn.format(n);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-MX", { day: "numeric", month: "long" });

/** Una oferta es vigente si hoy está dentro de su rango de fechas. */
export function isCurrent(validFrom: string | null, validTo: string | null, today = new Date()) {
  const t = today.toISOString().slice(0, 10);
  if (validFrom && t < validFrom) return false;
  if (validTo && t > validTo) return false;
  return true;
}
