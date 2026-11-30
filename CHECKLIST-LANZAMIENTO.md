# Checklist de lanzamiento

## Antes de publicar
- [ ] Completar todo lo de `PENDIENTES.md` (como mínimo: agenda, WhatsApp, correo y horario).
- [ ] **La doctora revisó y aprobó todo el contenido clínico** (5 páginas de servicio y preguntas frecuentes). Luego busca `REVISAR` en el código y quita los comentarios.
- [ ] Un abogado revisó la Política de privacidad y la de cookies.
- [ ] `npm run build` sin errores y revisión de `npm run preview` en el celular.
- [ ] Probar cada botón "Agendar" y "WhatsApp" (el mensaje precargado cambia según la página).

## Dominio y GitHub Pages
- [ ] Repositorio público en GitHub, Pages con "Source: GitHub Actions".
- [ ] DNS en NIC Chile apuntando a GitHub (ver README).
- [ ] Dominio personalizado `nidopediatria.cl` configurado en GitHub y "Enforce HTTPS" activo.
- [ ] Dominio verificado en la configuración de GitHub (evita que otro lo tome).
- [ ] `https://www.nidopediatria.cl` redirige a `https://nidopediatria.cl`.
- [ ] Dominio secundario `pediatraencasa.cl` redirige con 301 (ver README).

## SEO
- [ ] Validar el JSON-LD de Inicio, una página de servicio y Preguntas frecuentes en el [Rich Results Test](https://search.google.com/test/rich-results) y en el [Schema Markup Validator](https://validator.schema.org/).
- [ ] Alta en [Google Search Console](https://search.google.com/search-console) (propiedad de dominio o por meta tag) y envío de `https://nidopediatria.cl/sitemap-index.xml`.
- [ ] Solicitar indexación de Inicio y de las 5 páginas de servicio.
- [ ] Crear la ficha de **Google Business Profile** como "empresa de área de servicio" (sin dirección visible), con las 5 comunas (incluida Macul), la categoría "Pediatra", el horario, el teléfono y el enlace con UTM de `ENLACES-REDES.md`.
- [ ] Pedir las primeras **reseñas reales** en Google a familias atendidas (nunca reseñas inventadas ni incentivadas).

## Redes y vista previa
- [ ] Probar la vista previa enviando el enlace por WhatsApp a tu propio número.
- [ ] Revisar en el [Sharing Debugger de Facebook](https://developers.facebook.com/tools/debug/) y pulsar "Scrape again".
- [ ] Poner los enlaces con UTM de `ENLACES-REDES.md` en las bios de Instagram y TikTok.

## Analítica
- [ ] Cargar los IDs en `site.ts` y verificar que **nada** se cargue antes de aceptar cookies (pestaña Red del navegador).
- [ ] En GA4, marcar `click_agendar` y `click_whatsapp` como eventos clave.
- [ ] En Meta Events Manager, confirmar que llegan `Contact` y `Lead` sin parámetros con datos de salud.
- [ ] Lighthouse en móvil (Chrome DevTools → Lighthouse) sobre el sitio publicado.
