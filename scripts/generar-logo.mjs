// Genera src/assets/logo.svg y src/assets/logo-icono.svg (texto convertido a trazos con Lora/Nunito Sans).
import opentype from "opentype.js";
import { readFileSync, writeFileSync } from "node:fs";

const AZUL = "#1F2D5C", LADRILLO = "#B8432E", CORAL = "#D9694B";
const cargar = (p) => opentype.parse(readFileSync(p).buffer.slice(0));
const lora = cargar("node_modules/@fontsource/lora/files/lora-latin-700-normal.woff");
const sans = cargar("node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-700-normal.woff");

// Ícono: corazón coral sobre dos arcos (nido). viewBox 0 0 120 100
const icono = `
  <path fill="${CORAL}" d="M60 44 C52 37 46.5 31 46.5 23.5 C46.5 17.5 50.5 13.5 55 13.5 C57.3 13.5 59.1 14.8 60 16.6 C60.9 14.8 62.7 13.5 65 13.5 C69.5 13.5 73.5 17.5 73.5 23.5 C73.5 31 68 37 60 44 Z"/>
  <path fill="none" stroke="${AZUL}" stroke-width="6.5" stroke-linecap="round" d="M35 53 C43 66.5 77 66.5 85 53"/>
  <path fill="none" stroke="${AZUL}" stroke-width="8.5" stroke-linecap="round" d="M14 58 C28 89 92 89 106 58"/>`;

writeFileSync("src/assets/logo-icono.svg",
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" role="img" aria-label="Nido Pediatría">${icono}
</svg>\n`);

// Texto a trazos
// Glifo por glifo (evita las tablas GSUB que opentype.js no soporta), con kerning.
function trazar(font, texto, size, tracking = 0) {
  const path = new opentype.Path();
  let x = 0, prev = null;
  for (const ch of texto) {
    const g = font.charToGlyph(ch);
    if (prev) x += font.getKerningValue(prev, g) * (size / font.unitsPerEm);
    path.extend(g.getPath(x, 0, size));
    x += g.advanceWidth * (size / font.unitsPerEm) + tracking;
    prev = g;
  }
  return { path, w: x - tracking };
}
const nido = trazar(lora, "Nido", 72).path;
const bb = nido.getBoundingBox();
const nidoW = bb.x2 - bb.x1;
// PEDIATRÍA con espaciado amplio
const pedT = trazar(sans, "PEDIATRÍA", 17, 5.2);
const ped = { d: pedT.path.toPathData(2), w: pedT.w };

const iconW = 120, gap = 18, xTexto = iconW + gap;
const yNido = 64; // baseline
const ancho = Math.ceil(xTexto + Math.max(nidoW, ped.w) + 4);
const xPed = xTexto + (nidoW - ped.w) / 2 + 2;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} 100" role="img" aria-label="Nido Pediatría">
  <g transform="translate(0 2)">${icono}</g>
  <path fill="${AZUL}" transform="translate(${(xTexto - bb.x1).toFixed(1)} ${yNido})" d="${nido.toPathData(2)}"/>
  <path fill="${LADRILLO}" transform="translate(${xPed.toFixed(1)} 92)" d="${ped.d}"/>
</svg>\n`;
writeFileSync("src/assets/logo.svg", svg);
console.log("logo.svg", ancho, "x 100");
