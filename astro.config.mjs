// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Producción con dominio propio (sin base):
const SITE = "https://nidopediatria.cl";
const BASE = undefined;

// Para probar en GitHub Pages ANTES de tener dominio, comenta las dos líneas de arriba,
// descomenta estas y borra public/CNAME mientras tanto:
// const SITE = "https://<usuario>.github.io";
// const BASE = "/<repo>";

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "always" },
  integrations: [
    sitemap({
      // /enlaces es noindex y no va al sitemap
      filter: (page) => !page.includes("/enlaces/") && !page.includes("/404"),
      i18n: undefined,
    }),
  ],
});
