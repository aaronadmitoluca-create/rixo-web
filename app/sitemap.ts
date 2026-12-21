import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "aviso-de-privacidad/", "terminos/"].map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "weekly", priority: p ? 0.3 : 1 }));
}
