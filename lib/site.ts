/**
 * Configuración central de RIXO.
 * Los datos marcados como `null` están PENDIENTES de información oficial:
 * la interfaz los muestra como "Por confirmar" en lugar de inventarlos.
 */
export const site = {
  name: "RIXO",
  legalName: null as string | null, // Razón social pendiente
  tagline: "Todo lo que necesitas, al mejor precio.",
  closing: "RIXO, calidad y ahorro cerca de ti.",
  description:
    "RIXO es una empresa mexicana de cremerías y minisúper en San Mateo Atenco, Estado de México. Venta al menudeo y mayoreo de cremería, abarrotes, chiles y semillas, plásticos y desechables, bebidas y productos de temporada.",
  city: "San Mateo Atenco",
  state: "Estado de México",
  defaultHours: "Lunes a domingo, 8:00 a. m. a 9:00 p. m.",
  hoursNote: "Horario sujeto a cambios por sucursal.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.rixo.mx",
  // WhatsApp oficial de RIXO: 720 922 3705 (formato internacional para wa.me)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "527209223705",
  email: null as string | null, // Correo de contacto pendiente
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
  },
  formsEndpoint: process.env.NEXT_PUBLIC_FORMS_ENDPOINT || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  generalMapEmbedUrl: process.env.NEXT_PUBLIC_GENERAL_MAP_EMBED_URL || "",
  showDemo: (process.env.NEXT_PUBLIC_SHOW_DEMO ?? "true") !== "false",
  /** Banderas de funcionalidades futuras. No activar pagos sin autorización de la empresa. */
  features: {
    cart: false,
    onlineOrders: false,
    storePickup: false,
    onlinePayments: false,
  },
} as const;

export const nav = [
  { href: "#inicio", label: "Inicio" },
  { href: "#ofertas", label: "Ofertas" },
  { href: "#productos", label: "Productos" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#mayoreo", label: "Mayoreo" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#vacantes", label: "Vacantes" },
  { href: "#contacto", label: "Contacto" },
];
