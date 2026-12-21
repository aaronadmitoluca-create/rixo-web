import type { NextConfig } from "next";

/**
 * El sitio público se exporta como HTML estático (rápido, barato y seguro).
 * Los módulos privados (Mi RIXO y panel administrativo) vivirán en una
 * aplicación separada con servidor y autenticación; ver docs/ARQUITECTURA.md.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // Solo para vistas previas servidas desde una subcarpeta desconocida: rutas relativas a los recursos
  assetPrefix: process.env.RELATIVE_ASSETS ? "." : undefined,
};

export default nextConfig;
