/**
 * Mapa de roles y módulos para el futuro portal "Mi RIXO" y el panel administrativo.
 *
 * IMPORTANTE: este archivo documenta la política de acceso. La verificación real
 * debe ejecutarse SIEMPRE en el servidor (middleware + reglas de base de datos /
 * Row Level Security), nunca solo en el navegador. Ver docs/ARQUITECTURA.md.
 */
export const roles = [
  "administrador",
  "encargado_operacion",
  "encargado_administrativo",
  "encargado_inventarios",
  "encargado_tienda",
  "cajero_vendedor",
  "ayudante_tienda",
] as const;
export type Role = (typeof roles)[number];

export const roleLabels: Record<Role, string> = {
  administrador: "Administrador",
  encargado_operacion: "Encargado de operación",
  encargado_administrativo: "Encargado administrativo",
  encargado_inventarios: "Encargado de inventarios",
  encargado_tienda: "Encargado de tienda",
  cajero_vendedor: "Cajero vendedor",
  ayudante_tienda: "Ayudante de tienda",
};

/** "propio" = solo sus propios registros; "sucursal" = registros de su sucursal; "todo" = todas las sucursales. */
export type Scope = "propio" | "sucursal" | "todo";

const ALL: Role[] = [...roles];
const MANAGERS: Role[] = ["administrador", "encargado_operacion"];

export const modules: { id: string; label: string; stage: 2 | 3 | 4; access: Partial<Record<Role, Scope>> }[] = [
  { id: "asistencia", label: "Registro de entradas y salidas", stage: 2, access: { ...Object.fromEntries(ALL.map((r) => [r, "propio"])), encargado_tienda: "sucursal", encargado_operacion: "todo", administrador: "todo" } },
  { id: "horarios", label: "Consulta de horarios", stage: 2, access: { ...Object.fromEntries(ALL.map((r) => [r, "propio"])), encargado_tienda: "sucursal", encargado_operacion: "todo", administrador: "todo" } },
  { id: "comunicados", label: "Comunicados internos", stage: 2, access: Object.fromEntries(ALL.map((r) => [r, "todo"])) },
  { id: "manuales", label: "Manuales de operación", stage: 2, access: Object.fromEntries(ALL.map((r) => [r, "todo"])) },
  { id: "calendario", label: "Calendario de actividades", stage: 2, access: Object.fromEntries(ALL.map((r) => [r, "todo"])) },
  { id: "capacitaciones", label: "Capacitaciones", stage: 2, access: Object.fromEntries(ALL.map((r) => [r, "propio"])) },
  { id: "nomina", label: "Recibos de nómina", stage: 3, access: { ...Object.fromEntries(ALL.map((r) => [r, "propio"])), encargado_administrativo: "todo", administrador: "todo" } },
  { id: "bonos", label: "Bonos de puntualidad", stage: 3, access: { ...Object.fromEntries(ALL.map((r) => [r, "propio"])), encargado_administrativo: "todo", administrador: "todo" } },
  { id: "metas", label: "Metas semanales de ventas", stage: 3, access: { encargado_tienda: "sucursal", cajero_vendedor: "sucursal", encargado_operacion: "todo", administrador: "todo" } },
  { id: "comisiones", label: "Comisiones", stage: 3, access: { cajero_vendedor: "propio", encargado_tienda: "sucursal", encargado_administrativo: "todo", administrador: "todo" } },
  { id: "dinamicas", label: "Dinámicas semanales", stage: 2, access: Object.fromEntries(ALL.map((r) => [r, "todo"])) },
  { id: "pedidos", label: "Formularios de pedidos por sucursal", stage: 3, access: { encargado_tienda: "sucursal", encargado_inventarios: "todo", encargado_operacion: "todo", administrador: "todo" } },
  { id: "inventarios", label: "Reportes de inventarios", stage: 3, access: { encargado_tienda: "sucursal", encargado_inventarios: "todo", encargado_operacion: "todo", administrador: "todo" } },
  { id: "mermas", label: "Reportes de mermas", stage: 3, access: { encargado_tienda: "sucursal", encargado_inventarios: "todo", encargado_operacion: "todo", administrador: "todo" } },
  { id: "precios", label: "Actualizaciones de precios", stage: 3, access: { encargado_tienda: "sucursal", cajero_vendedor: "sucursal", encargado_operacion: "todo", administrador: "todo" } },
  { id: "admin", label: "Panel administrativo", stage: 3, access: Object.fromEntries(MANAGERS.map((r) => [r, "todo"])) },
];

export function canAccess(role: Role, moduleId: string): Scope | null {
  return modules.find((m) => m.id === moduleId)?.access[role] ?? null;
}
