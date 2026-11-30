// Auditoría rápida del build: títulos, descripciones, H1, JSON-LD, palabras y JS.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const html = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") && html.push(p); });
walk("dist");
const titulos = new Set(), descs = new Set();
for (const f of html.sort()) {
  const s = readFileSync(f, "utf8");
  const t = s.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
  const d = s.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "";
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  const ld = [...s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => { try { return JSON.parse(m[1])["@type"]; } catch { return "JSON-INVALIDO"; } });
  const main = s.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
  const palabras = main.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const avisos = [];
  if (t.replace(/&amp;/g, "&").length > 60) avisos.push(`title ${t.length}>60`);
  const dl = d.replace(/&amp;/g, "&").length; if (dl < 140 || dl > 155) avisos.push(`desc ${dl}`);
  if (h1 !== 1) avisos.push(`h1=${h1}`);
  if (titulos.has(t)) avisos.push("title duplicado"); titulos.add(t);
  if (descs.has(d)) avisos.push("desc duplicada"); descs.add(d);
  console.log(f.replace("dist/", "").padEnd(52), `t${t.length} d${dl} pal${palabras}`, JSON.stringify(ld), f.includes("servicios/") ? (s.includes("<!-- REVISAR") ? "REVISAR✓" : "SIN REVISAR") : "", avisos.join(" ") || "ok");
}
const js = readdirSync("dist/_astro").filter((f) => f.endsWith(".js"));
console.log("JS archivos:", js.map((f) => `${f} ${statSync(join("dist/_astro", f)).size}B`).join(", ") || "ninguno (todo inline)");
