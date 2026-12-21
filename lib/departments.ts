import type { DepartmentId } from "./types";

export const departments: { id: DepartmentId; label: string; short: string; catalog: boolean }[] = [
  { id: "cremeria", label: "Cremería", short: "Quesos, cremas, embutidos y lácteos", catalog: true },
  { id: "abarrotes", label: "Abarrotes", short: "Básicos de la despensa", catalog: true },
  { id: "chiles-semillas", label: "Chiles y semillas", short: "Chiles secos, granos y semillas", catalog: true },
  { id: "plasticos-desechables", label: "Plásticos y desechables", short: "Para tu negocio o evento", catalog: true },
  { id: "bebidas", label: "Bebidas", short: "Refrescos, aguas y jugos", catalog: true },
  { id: "consumo-cotidiano", label: "Consumo cotidiano", short: "Limpieza e higiene", catalog: false },
  { id: "temporada", label: "Temporada", short: "Productos de cada temporada", catalog: true },
];

export const departmentLabel = (id: DepartmentId) =>
  departments.find((d) => d.id === id)?.label ?? id;
