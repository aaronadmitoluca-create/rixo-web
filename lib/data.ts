"use client";
import offersJson from "@/data/offers.json";
import productsJson from "@/data/products.json";
import vacanciesJson from "@/data/vacancies.json";
import bannersJson from "@/data/banners.json";
import type { Banner, Branch, DepartmentId, Offer, OfferTag, Product, Vacancy } from "./types";
import { bool, list, num, str, useSheet } from "./sheets";
import { site } from "./site";

import { localBranches } from "./local-data";

const S = {
  offers: process.env.NEXT_PUBLIC_SHEET_OFFERS_CSV,
  products: process.env.NEXT_PUBLIC_SHEET_PRODUCTS_CSV,
  branches: process.env.NEXT_PUBLIC_SHEET_BRANCHES_CSV,
  vacancies: process.env.NEXT_PUBLIC_SHEET_VACANCIES_CSV,
  banners: process.env.NEXT_PUBLIC_SHEET_BANNERS_CSV,
};

const hideDemo = <T extends { demo: boolean }>(xs: T[]) => (site.showDemo ? xs : xs.filter((x) => !x.demo));

export function useOffers() {
  const r = useSheet<Offer>(S.offers, offersJson as Offer[], (x) =>
    x.nombre
      ? {
          id: x.id || x.nombre,
          name: x.nombre,
          department: (x.departamento || "abarrotes") as DepartmentId,
          image: str(x.imagen),
          tag: (x.etiqueta || "Oferta de la semana") as OfferTag,
          regularPrice: num(x.precio_regular),
          promoPrice: num(x.precio_promocion),
          perPiece: num(x.precio_pieza),
          perKg: num(x.precio_kg),
          perQuarterKg: num(x.precio_cuarto_kg),
          perPackage: num(x.precio_paquete),
          packageDescription: str(x.descripcion_paquete),
          quantityPromo: str(x.promocion_cantidad),
          validFrom: str(x.vigencia_inicio),
          validTo: str(x.vigencia_fin),
          branches: list(x.sucursales),
          demo: false,
        }
      : null,
  );
  return { ...r, data: hideDemo(r.data) };
}

export function useProducts() {
  const r = useSheet<Product>(S.products, productsJson as Product[], (x) =>
    x.nombre
      ? {
          id: x.id || x.nombre,
          name: x.nombre,
          department: (x.departamento || "abarrotes") as DepartmentId,
          presentation: str(x.presentacion),
          image: str(x.imagen),
          featured: bool(x.destacado),
          isNew: bool(x.nuevo),
          onPromo: bool(x.en_promocion),
          demo: false,
        }
      : null,
  );
  return { ...r, data: hideDemo(r.data) };
}

export function useBranches() {
  const r = useSheet<Branch>(S.branches, localBranches, (x) =>
    x.nombre
      ? {
          id: x.id || x.nombre,
          name: x.nombre,
          zone: str(x.zona),
          address: str(x.direccion),
          hours: x.horario || "8:00 a. m. a 9:00 p. m.",
          phone: str(x.telefono),
          whatsapp: str(x.whatsapp),
          photo: str(x.foto),
          mapsUrl: str(x.como_llegar),
          embedUrl: str(x.mapa_embed),
          active: x.activa ? bool(x.activa) : true,
        }
      : null,
  );
  return { ...r, data: r.data.filter((b) => b.active) };
}

export function useVacancies() {
  const r = useSheet<Vacancy>(S.vacancies, vacanciesJson as Vacancy[], (x) =>
    x.puesto
      ? { id: x.id || x.puesto, title: x.puesto, description: x.descripcion || "", branch: str(x.sucursal), schedule: str(x.horario), open: x.abierta ? bool(x.abierta) : true }
      : null,
  );
  return { ...r, data: r.data.filter((v) => v.open) };
}

export function useBanners() {
  return useSheet<Banner>(S.banners, bannersJson as Banner[], (x) =>
    x.titulo
      ? { id: x.id || x.titulo, eyebrow: x.antetitulo || "", title: x.titulo, text: x.texto || "", cta: x.boton || "Ver más", href: x.enlace || "#ofertas", tone: (x.tono as Banner["tone"]) || "navy" }
      : null,
  );
}
