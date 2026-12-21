"use client";
/**
 * Integración con Google Sheets (lectura).
 *
 * Cada hoja se publica como CSV ("Archivo > Compartir > Publicar en la web").
 * Si la variable de entorno correspondiente existe, el sitio lee los datos
 * directamente de la hoja al cargar; así el equipo de RIXO actualiza precios,
 * ofertas y productos sin tocar código. Si no existe o falla, se usan los
 * archivos locales de /data como respaldo.
 *
 * Plantillas de columnas: docs/plantillas-sheets/*.csv
 */
import { useEffect, useState } from "react";

export function parseCSV(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [header, ...body] = rows.filter((r) => r.some((v) => v.trim() !== ""));
  if (!header) return [];
  const keys = header.map((h) => h.trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

// Conversores de celdas
export const num = (v?: string) => {
  if (!v) return null;
  const n = Number(v.replace(/[$,\s]/g, ""));
  return Number.isFinite(n) ? n : null;
};
export const str = (v?: string) => (v && v.length ? v : null);
export const bool = (v?: string) => /^(si|sí|true|1|x)$/i.test(v ?? "");
export const list = (v?: string) =>
  !v || /^todas$/i.test(v) ? ("todas" as const) : v.split(/[;|]/).map((s) => s.trim()).filter(Boolean);

/** Devuelve los datos locales y, si hay hoja configurada, los reemplaza con los de la hoja. */
export function useSheet<T>(url: string | undefined, fallback: T[], map: (r: Record<string, string>) => T | null) {
  const [data, setData] = useState<T[]>(fallback);
  const [source, setSource] = useState<"local" | "sheet">("local");
  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    fetch(url, { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((txt) => {
        if (cancelled) return;
        const rows = parseCSV(txt).map(map).filter(Boolean) as T[];
        if (rows.length) { setData(rows); setSource("sheet"); }
      })
      .catch(() => { /* se conserva el respaldo local */ });
    return () => { cancelled = true; };
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, source };
}
