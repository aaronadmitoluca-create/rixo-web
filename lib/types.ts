export type DepartmentId =
  | "cremeria"
  | "abarrotes"
  | "chiles-semillas"
  | "plasticos-desechables"
  | "bebidas"
  | "consumo-cotidiano"
  | "temporada";

export interface Branch {
  id: string;
  name: string;
  zone: string | null;
  address: string | null;
  hours: string;
  phone: string | null;
  whatsapp: string | null;
  photo: string | null;
  mapsUrl: string | null; // enlace "Cómo llegar"
  embedUrl: string | null; // iframe de Google Maps de la sucursal
  active: boolean;
}

export type OfferTag =
  | "Oferta de la semana"
  | "Precio especial"
  | "Precio de mayoreo"
  | "¡Llévate 2 y paga menos!"
  | "Producto de temporada";

export interface Offer {
  id: string;
  name: string;
  department: DepartmentId;
  image: string | null;
  tag: OfferTag;
  regularPrice: number | null;
  promoPrice: number | null;
  perPiece: number | null;
  perKg: number | null;
  perQuarterKg: number | null;
  perPackage: number | null;
  packageDescription: string | null;
  quantityPromo: string | null;
  validFrom: string | null; // AAAA-MM-DD
  validTo: string | null; // AAAA-MM-DD
  branches: string[] | "todas";
  demo: boolean;
}

export interface Product {
  id: string;
  name: string;
  department: DepartmentId;
  presentation: string | null;
  image: string | null;
  featured: boolean;
  isNew: boolean;
  onPromo: boolean;
  demo: boolean;
}

export interface Vacancy {
  id: string;
  title: string;
  description: string;
  branch: string | null;
  schedule: string | null;
  open: boolean;
}

export interface Banner {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  tone: "navy" | "blue" | "light";
}
