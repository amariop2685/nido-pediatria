# Pendientes

Todo lo que falta para publicar. Los datos se cambian en **`src/config/site.ts`** (salvo que se indique otro archivo). Mientras un valor empiece con `TODO`, el sitio no lo publica: muestra un marcador amarillo visible o no carga el script.

## Datos del negocio (`src/config/site.ts`)

| Dato | Campo | Dónde se usa | Qué pasa mientras falta |
|---|---|---|---|
| URL pública de la agenda online | `agendaUrl` | Todos los botones "Agendar" (header, hero, servicios, CTA final, /enlaces) | Los botones apuntan a `#pendiente-agenda` |
| ¿La agenda acepta parámetros UTM? | `agendaAceptaUtm` | Botones "Agendar" | Queda en `false`: no se agregan UTM. Pruébalo abriendo `tu-agenda?utm_source=web` y, si funciona, ponlo en `true` |
| Número de WhatsApp (`569XXXXXXXX`) | `whatsapp` | Botones de WhatsApp, Capi, footer, `telephone` del JSON-LD | Los enlaces apuntan a `#pendiente-whatsapp`; el footer muestra TODO |
| Correo de contacto | `email` | Footer, JSON-LD, política de privacidad | Marcador TODO visible |
| Horario de atención (texto) | `horario` | Footer | Marcador TODO visible |
| Horario estructurado | `horarioEstructurado` | `openingHoursSpecification` del JSON-LD | No se publica horario en Google |
| Duración aproximada de la visita | `duracionVisita` | Pregunta frecuente "¿Cuánto dura la visita?" | Respuesta genérica + marcador TODO |
| Medios de pago | `mediosDePago` | Pregunta frecuente "¿Cómo se paga?" | Marcador TODO; la pregunta no va al schema FAQPage |
| Instagram | `redes.instagram` | Footer, /enlaces, `sameAs` del JSON-LD | No aparece el ícono |
| Facebook | `redes.facebook` | Footer, `sameAs` | No aparece el ícono |
| TikTok | `redes.tiktok` | Footer, /enlaces, `sameAs` | No aparece el ícono |
| ID de GA4 (`G-XXXX`) | `analytics.ga4` | Analítica (tras consentimiento) | No se carga |
| ID de Meta Pixel | `analytics.metaPixel` | Publicidad (tras consentimiento) | No se carga |
| ID de TikTok Pixel | `analytics.tiktokPixel` | Publicidad (tras consentimiento) | No se carga |
| Código de verificación de Search Console | `analytics.googleSiteVerification` | `<meta name="google-site-verification">` | No se agrega la etiqueta |
| Compra del dominio secundario | `dominioSecundario` | Solo README (redirección) | — |

> El banner de cookies **solo aparece cuando hay al menos un ID de analítica configurado**. Sin IDs, el sitio no usa cookies y no muestra banner.

## Contenido

| Pendiente | Archivo | Detalle |
|---|---|---|
| **Revisión clínica de las 5 páginas de servicio** | `src/data/servicios.ts` | Borrador médico general. Cada página lleva `<!-- REVISAR: validar con la doctora -->` en el HTML |
| Revisión clínica de las preguntas frecuentes | `src/data/faq.ts` | Incluye el texto sobre reembolso |
| Rango de edad que atiende la doctora | `src/data/faq.ts` (`faqExtra`) | Pregunta "¿Atienden a recién nacidos?" sin respuesta |
| Bio personal de la doctora en sus palabras | `src/pages/la-doctora.astro` | Marcador TODO en la sección Experiencia |
| Ilustración final de Capi | `src/assets/capi.svg` | La actual es una v1 simple; reemplazar manteniendo el nombre y el `viewBox` cuadrado |

## Legal (`src/pages/politica-de-privacidad.astro` y `politica-de-cookies.astro`)

- **Revisión de un abogado** de ambas políticas (borrador según Ley 19.628 y Ley 21.719).
- Definir quién es el responsable del tratamiento (persona natural o sociedad) y qué datos de identificación corresponde publicar.
- Nombre del proveedor de la agenda online.
- Plazos de conservación de los datos.
- Fecha de "última actualización".

## Recursos

- Las cuatro fotos y el logo original ya están en `src/assets/`. Si cambias una foto, usa el mismo nombre de archivo.
