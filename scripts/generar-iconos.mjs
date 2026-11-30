// Genera favicons e íconos de app desde src/assets/logo-icono.svg → public/
import sharp from "sharp";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";

const svg = readFileSync("src/assets/logo-icono.svg");
// Versión cuadrada con margen para íconos de app
const cuadrado = (fondo) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -20 140 140">${fondo ? '<rect x="-10" y="-20" width="140" height="140" fill="#FFFFFF"/>' : ""}${svg.toString().replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")}</svg>`
);
writeFileSync("public/favicon.svg", cuadrado(false));
const png = (size, fondo = true) => sharp(cuadrado(fondo), { density: 600 }).resize(size, size).png().toBuffer();

writeFileSync("public/apple-touch-icon.png", await png(180));
writeFileSync("public/icon-192.png", await png(192));
writeFileSync("public/icon-512.png", await png(512));

// favicon.ico con imágenes PNG embebidas (16, 32, 48)
const tam = [16, 32, 48];
const imgs = await Promise.all(tam.map((t) => png(t)));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(tam.length, 4);
let offset = 6 + 16 * tam.length;
const dir = tam.map((t, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(t, 0); e.writeUInt8(t, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(imgs[i].length, 8); e.writeUInt32LE(offset, 12);
  offset += imgs[i].length; return e;
});
writeFileSync("public/favicon.ico", Buffer.concat([header, ...dir, ...imgs]));

writeFileSync("public/site.webmanifest", JSON.stringify({
  name: "Nido · Pediatría a domicilio",
  short_name: "Nido",
  start_url: "./",
  display: "standalone",
  theme_color: "#1F2D5C",
  background_color: "#FFFFFF",
  lang: "es-CL",
  icons: [
    { src: "icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
}, null, 2));
console.log("Íconos generados en public/");
