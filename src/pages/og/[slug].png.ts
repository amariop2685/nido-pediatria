/**
 * Imagen Open Graph 1200×630 por página, generada en el build con satori + resvg.
 * Fondo: redes-horizontal.jpg (doctora a la derecha). Texto en la columna blanca de la izquierda.
 * Para la vista previa cuadrada de WhatsApp, la foto se desplaza hacia el centro.
 */
import type { APIRoute, GetStaticPaths } from "astro";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { ogPaginas } from "../../data/paginas";
import { site } from "../../config/site";

const raiz = process.cwd();
const leer = (p: string) => readFileSync(`${raiz}/${p}`);
const loraBold = leer("src/assets/og-fonts/lora-latin-700-normal.woff");
const sansBold = leer("src/assets/og-fonts/nunito-sans-latin-700-normal.woff");
const fondo = `data:image/jpeg;base64,${leer("src/assets/fotos/redes-horizontal.jpg").toString("base64")}`;
const logo = `data:image/svg+xml;base64,${leer("src/assets/logo.svg").toString("base64")}`;

export const getStaticPaths: GetStaticPaths = () =>
  ogPaginas.map((p) => ({ params: { slug: p.slug }, props: { titulo: p.titulo } }));

const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}) => ({
  type,
  props: { style, children, ...extra },
});

export const GET: APIRoute = async ({ props }) => {
  const titulo = String(props.titulo);
  const size = titulo.length > 48 ? 48 : titulo.length > 30 ? 56 : 64;
  const arbol = h("div", { width: 1200, height: 630, display: "flex", position: "relative", backgroundColor: "#FFFFFF" }, [
    // Foto desplazada para que la doctora quede más cerca del centro (recorte cuadrado de WhatsApp)
    h("img", { position: "absolute", left: -200, top: -45, width: 1410, height: 740, objectFit: "cover" }, undefined, {
      src: fondo,
      width: 1410,
      height: 740,
    }),
    // Velo blanco a la izquierda para asegurar el contraste del texto
    h("div", {
      position: "absolute", left: 0, top: 0, width: 700, height: 630, display: "flex",
      backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.94) 72%, rgba(255,255,255,0) 100%)",
    }),
    // Franja roja fina
    h("div", { position: "absolute", left: 0, top: 0, width: 1200, height: 10, backgroundColor: "#B8432E", display: "flex" }),
    // Columna de texto
    h("div", {
      position: "absolute", left: 64, top: 64, width: 520, height: 506, display: "flex",
      flexDirection: "column", justifyContent: "space-between",
    }, [
      h("img", { width: 210, height: 70 }, undefined, { src: logo, width: 210, height: 70 }),
      h("div", { display: "flex", fontFamily: "Lora", fontWeight: 700, fontSize: size, lineHeight: 1.12, color: "#1F2D5C" }, titulo),
      h("div", { display: "flex", flexDirection: "column", gap: 6 }, [
        h("div", { display: "flex", fontFamily: "Nunito Sans", fontWeight: 700, fontSize: 26, color: "#1B2240" },
          `${site.doctora.nombreCorto} · Pediatra a domicilio`),
        h("div", { display: "flex", fontFamily: "Nunito Sans", fontWeight: 700, fontSize: 24, color: "#B8432E" },
          site.dominio.replace("https://", "")),
      ]),
    ]),
  ]);
  const svg = await satori(arbol as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Lora", data: loraBold, weight: 700, style: "normal" },
      { name: "Nunito Sans", data: sansBold, weight: 700, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
