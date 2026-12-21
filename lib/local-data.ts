import branchesJson from "@/data/branches.json";
import type { Branch } from "./types";

/** Datos locales disponibles en componentes de servidor (respaldo de Google Sheets). */
export const localBranches = branchesJson as Branch[];
