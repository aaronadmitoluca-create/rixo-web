// Ajusta rutas absolutas a relativas en /out para vistas previas servidas desde una subcarpeta.
// Uso: RELATIVE_ASSETS=1 npm run build && node scripts/preview-relative.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
const root = "out";
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(root).filter((f) => f.endsWith(".html"))) {
  const depth = relative(root, f).split(sep).length - 1;
  const up = depth ? "../".repeat(depth) : "./";
  let s = readFileSync(f, "utf8");
  s = s.replaceAll('"./_next/', `"${up}_next/`).replaceAll('"/img/', `"${up}img/`).replaceAll('"/icon.png', `"${up}icon.png`).replaceAll('"/apple-icon.png', `"${up}apple-icon.png`);
  writeFileSync(f, s);
}
console.log("ok");
