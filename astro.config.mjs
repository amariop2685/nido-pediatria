// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Por defecto: dominio propio, sin base.
// Mientras el dominio no esté activo, el workflow de GitHub define SITE_URL y BASE_PATH
// para publicar en https://<usuario>.github.io/<repo>/ (ver .github/workflows/deploy.yml).
const SITE = process.env.SITE_URL || "https://nidopediatria.cl";
const BASE = process.env.BASE_PATH || undefined;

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
