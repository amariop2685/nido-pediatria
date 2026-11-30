# Nido · Pediatría a domicilio

Sitio web estático de la Dra. Angela Acosta, pediatra a domicilio en Santiago. Hecho con **Astro** y publicado en **GitHub Pages**.

## Instalación

Requiere Node.js 22.23 o superior (el workflow usa Node 24).

```bash
npm install
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera el sitio en dist/
npm run preview    # sirve dist/ para revisarlo
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, WhatsApp, agenda, precio, comunas, horario, redes, IDs de analítica | `src/config/site.ts` |
| Textos de las páginas de servicio | `src/data/servicios.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Títulos y descripciones para Google, título de la imagen para redes | `src/data/paginas.ts` |
| Colores, tipografía, radios | `src/styles/tokens.css` |
| Fotos | `src/assets/fotos/` (reemplaza con el **mismo nombre de archivo**) |
| Mascota Capi | `src/assets/capi.svg` |

Cualquier valor de `site.ts` que empiece con `TODO` se considera pendiente: no se publica como enlace ni se carga como script. Ver `PENDIENTES.md`.

### Scripts auxiliares

```bash
npm run iconos                     # regenera favicons e íconos de app desde src/assets/logo-icono.svg
npm run fuentes                    # vuelve a copiar las fuentes Lora y Nunito Sans desde node_modules
node scripts/generar-logo.mjs      # regenera logo.svg y logo-icono.svg (texto convertido a trazos)
node scripts/auditar.mjs           # revisa en dist/ títulos, descripciones, H1, JSON-LD y palabras
```

## Qué incluye

- 13 páginas: Inicio, 5 servicios, La doctora, Zona de atención, Preguntas frecuentes, Privacidad, Cookies, `/enlaces` (link in bio, `noindex`) y 404.
- SEO: `title` y `description` únicos, `canonical`, Open Graph y Twitter Cards, JSON-LD (`Physician` + `MedicalBusiness` sin dirección, `Person`, `WebSite`, `BreadcrumbList`, `FAQPage`), `sitemap-index.xml` y `robots.txt`.
- Una imagen Open Graph de 1200×630 por página, generada en el build (`src/pages/og/[slug].png.ts`).
- Banner de cookies propio; GA4, Meta Pixel y TikTok Pixel se cargan **solo** después del consentimiento. Los píxeles de Meta y TikTok **no** se cargan en las páginas de servicio (políticas de salud de Meta) y solo reciben `Contact`/`Lead` sin parámetros.
- Eventos: `click_agendar`, `click_whatsapp` (con la sección), `click_telefono`, `click_red_social`, `ver_servicio` (solo GA4).
- Sin JavaScript externo: unos 3 KB de JS en línea (menú móvil y banner de cookies).

## Publicar en GitHub Pages

1. Crea un repositorio **público** en GitHub (el plan gratuito de Pages lo exige) y sube el proyecto a la rama `main`. Nunca subas claves, tokens ni datos personales. Los IDs de analítica sí pueden ir, porque igual quedan visibles en el HTML.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` construye y publica el sitio con cada `push` a `main`.
4. En **Settings → Pages → Custom domain** escribe `nidopediatria.cl` y guarda. El archivo `public/CNAME` ya lo contiene.
5. Cuando el DNS esté listo y GitHub emita el certificado, activa **Enforce HTTPS**.

### Antes de tener el dominio activo

Mientras `nidopediatria.cl` no apunte a GitHub, el workflow publica en `https://amariop2685.github.io/nido-pediatria/` usando las variables `SITE_URL` y `BASE_PATH` (bloque `env` en `.github/workflows/deploy.yml`). **Cuando el dominio esté activo, borra ese bloque `env`** y configura el dominio en Settings → Pages. Todas las rutas internas funcionan con ambas variantes. Las URL canónicas y las de la imagen para redes siempre apuntan a `nidopediatria.cl`, así que la vista previa en redes recién funcionará con el dominio activo.

## DNS en NIC Chile

En NIC Chile, en **Mis dominios → nidopediatria.cl → Servidores DNS**, usa los DNS de tu proveedor (NIC Chile no administra registros por sí mismo; puedes usar Cloudflare gratis, ver más abajo). En ese proveedor crea:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<usuario>.github.io` |

Con el apex y `www` configurados, GitHub Pages redirige `www.nidopediatria.cl` a `nidopediatria.cl` automáticamente. Si usas Cloudflare, deja estos registros en **"DNS only"** (nube gris) para que GitHub pueda emitir el certificado HTTPS.

### Verificar el dominio en GitHub

Para evitar que otra cuenta tome el dominio: en tu perfil de GitHub, **Settings → Pages → Add a domain**, escribe `nidopediatria.cl` y crea el registro TXT que te indica (`_github-pages-challenge-<usuario>`). Luego pulsa **Verify**.

## Dominio secundario `pediatraencasa.cl`

GitHub Pages admite un solo dominio por repositorio. Dos alternativas:

**a) Recomendada: Cloudflare (plan gratis)**
1. Agrega `pediatraencasa.cl` a Cloudflare y en NIC Chile cambia sus DNS a los de Cloudflare.
2. Crea un registro `A` para `@` hacia `192.0.2.1` y un `CNAME` `www` hacia `pediatraencasa.cl`, ambos **con proxy** (nube naranja).
3. En **Rules → Redirect Rules** crea una regla: *todas las solicitudes* → URL dinámica `concat("https://nidopediatria.cl", http.request.uri.path)`, código **301**, conservando la query string.

**b) Segundo repositorio mínimo**
Un repositorio aparte con Pages activado, un `CNAME` con `pediatraencasa.cl` y este `index.html` (y una copia como `404.html`):

```html
<!doctype html>
<html lang="es-CL">
<head>
  <meta charset="utf-8">
  <title>Nido Pediatría</title>
  <link rel="canonical" href="https://nidopediatria.cl/">
  <meta http-equiv="refresh" content="0; url=https://nidopediatria.cl/">
  <meta name="robots" content="noindex">
</head>
<body><a href="https://nidopediatria.cl/">Ir a nidopediatria.cl</a></body>
</html>
```

No es un 301 real, por eso la opción (a) es mejor para SEO.

## Google Search Console

1. Entra a [search.google.com/search-console](https://search.google.com/search-console).
2. Opción A: propiedad de **dominio** (`nidopediatria.cl`), verificada con un registro TXT en el DNS.
   Opción B: propiedad de **prefijo de URL**, verificada con meta tag: copia solo el código del `content` en `analytics.googleSiteVerification` de `site.ts` y publica.
3. En **Sitemaps** envía `sitemap-index.xml`.

## Google Business Profile

1. En [business.google.com](https://business.google.com) crea el perfil con el nombre real del negocio y la categoría principal **"Pediatra"**.
2. Cuando pregunte si los clientes visitan una ubicación, responde **No**: así queda como **empresa de área de servicio**, sin dirección visible.
3. Agrega como área de servicio las comunas de `site.comunas` (Ñuñoa, Providencia, La Reina, Las Condes y Macul).
4. Completa el horario, el teléfono y el sitio web con el enlace con UTM de `ENLACES-REDES.md`.
5. Verifica el perfil (Google suele pedir un video o una llamada).
6. Pide reseñas a familias reales atendidas. Nunca las ofrezcas a cambio de descuentos.

## Estructura

```
src/
  config/site.ts           datos del negocio
  data/                    servicios, preguntas, SEO por página, íconos
  lib/links.ts             URLs internas (compatibles con base), WhatsApp, agenda
  lib/schema.ts            JSON-LD
  components/              Header, Footer, SEO, Capi, banner de cookies, botones…
  layouts/Base.astro       estructura HTML común
  pages/                   páginas y endpoints (og/*.png, robots.txt)
  assets/                  logo, fotos, Capi y fuentes
scripts/                   generación de logo, íconos y fuentes; auditoría
```
