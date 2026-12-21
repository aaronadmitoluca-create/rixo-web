import { site } from "./site";

/**
 * Construye un enlace de WhatsApp. Si aún no hay número oficial configurado,
 * WhatsApp abrirá el selector de contacto con el mensaje prellenado.
 */
export function waLink(message: string, number: string | null = site.whatsapp) {
  const text = encodeURIComponent(message);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const hasWhatsApp = () => Boolean(site.whatsapp);
