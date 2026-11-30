// Copia las fuentes autoalojadas (subconjunto latin) desde @fontsource a src/assets/fonts (Vite las procesa) y src/assets/og-fonts.
import { copyFileSync, mkdirSync } from "node:fs";
const pares = [
  ["lora", "lora-latin-600-normal"],
  ["lora", "lora-latin-700-normal"],
  ["nunito-sans", "nunito-sans-latin-400-normal"],
  ["nunito-sans", "nunito-sans-latin-600-normal"],
  ["nunito-sans", "nunito-sans-latin-700-normal"],
];
mkdirSync("src/assets/fonts", { recursive: true });
mkdirSync("src/assets/og-fonts", { recursive: true });
for (const [pkg, f] of pares) {
  copyFileSync(`node_modules/@fontsource/${pkg}/files/${f}.woff2`, `src/assets/fonts/${f}.woff2`);
  // satori no lee woff2: para la imagen OG usamos woff
  copyFileSync(`node_modules/@fontsource/${pkg}/files/${f}.woff`, `src/assets/og-fonts/${f}.woff`);
}
console.log("Fuentes copiadas.");
