"use client";
import { z } from "zod";
import { site } from "./site";

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^\+?\d{10,13}$/.test(v), "Escribe un teléfono válido de 10 dígitos");
const required = (msg: string) => z.string().trim().min(2, msg);
const optional = z.string().trim().max(2000).optional().default("");

export const schemas = {
  mayoreo: z.object({
    nombre: required("Escribe tu nombre"),
    negocio: required("Escribe el nombre de tu negocio"),
    telefono: phone,
    productos: z.string().trim().min(3, "Cuéntanos qué productos te interesan"),
    cantidades: optional,
    sucursal: z.string().min(1, "Elige una sucursal"),
    comentarios: optional,
  }),
  vacante: z.object({
    nombre: z.string().trim().min(5, "Escribe tu nombre completo"),
    telefono: phone,
    puesto: z.string().min(1, "Elige un puesto"),
    disponibilidad: z.string().min(1, "Indica tu disponibilidad"),
    experiencia: optional,
    sucursal: z.string().min(1, "Elige una sucursal"),
    privacidad: z.literal("on", { message: "Debes aceptar el aviso de privacidad" }),
  }),
  proveedor: z.object({
    empresa: required("Escribe el nombre de la empresa"),
    representante: required("Escribe el nombre del representante"),
    telefono: phone,
    correo: z.string().trim().email("Escribe un correo válido"),
    categoria: z.string().min(1, "Elige una categoría"),
    propuesta: z.string().trim().min(10, "Describe brevemente tu propuesta"),
    privacidad: z.literal("on", { message: "Debes aceptar el aviso de privacidad" }),
  }),
};

export type FormType = keyof typeof schemas;

export const MAX_FILE_MB = 5;

export async function fileToPayload(file: File | null) {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new Error(`El archivo supera ${MAX_FILE_MB} MB`);
  const buf = await file.arrayBuffer();
  let bin = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return { name: file.name, type: file.type, base64: btoa(bin) };
}

export const formsConnected = () => Boolean(site.formsEndpoint);

/**
 * Envía el formulario al endpoint de Google Apps Script (docs/google-apps-script.gs),
 * que lo guarda en Google Sheets y los archivos en una carpeta privada de Drive.
 * Se usa text/plain para evitar la verificación CORS previa que Apps Script no soporta.
 */
export async function submitForm(type: FormType, data: Record<string, unknown>) {
  if (!site.formsEndpoint) return { ok: false as const, reason: "not-configured" as const };
  try {
    const res = await fetch(site.formsEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ type, sentAt: new Date().toISOString(), data }),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.ok !== false ? { ok: true as const } : { ok: false as const, reason: "error" as const };
  } catch {
    return { ok: false as const, reason: "error" as const };
  }
}
