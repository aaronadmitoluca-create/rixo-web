/** Antepone el basePath configurado a rutas de archivos estáticos en /public. */
export const withBase = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
