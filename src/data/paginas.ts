/**
 * Registro SEO de cada página: title (≤60), description (140–155) y título de la imagen OG.
 * Las páginas de servicio toman estos datos de servicios.ts.
 */
import { servicios } from "./servicios";
import { comunasTexto } from "../lib/links";

export interface PaginaSEO {
  ruta: string;
  title: string;
  description: string;
  /** Texto grande de la imagen Open Graph */
  ogTitulo: string;
  noindex?: boolean;
}

export const paginas = {
  inicio: {
    ruta: "/",
    title: "Pediatra a domicilio en Santiago | Nido Pediatría",
    description:
      "Pediatra a domicilio en Santiago: control sano y enfermedades agudas en casa. Ñuñoa, Providencia, La Reina, Las Condes y Macul. Agenda tu visita hoy.",
    ogTitulo: "Pediatra a domicilio en Santiago",
  },
  doctora: {
    ruta: "/la-doctora/",
    title: "Dra. Angela Acosta, pediatra a domicilio | Nido Pediatría",
    description:
      "Conoce a la Dra. Angela Acosta, pediatra especialista de la U. de Valparaíso con más de 12 años atendiendo niños en Chile. Agenda una visita en tu casa.",
    ogTitulo: "Conoce a la Dra. Angela Acosta",
  },
  zona: {
    ruta: "/zona-de-atencion/",
    title: "Pediatra a domicilio Ñuñoa, Providencia, Las Condes | Nido",
    description:
      "Pediatra a domicilio en Ñuñoa, Providencia, La Reina, Las Condes y Macul. Revisa la zona de atención de Nido Pediatría en Santiago y agenda tu visita.",
    ogTitulo: `Pediatra a domicilio en ${comunasTexto()}`,
  },
  faq: {
    ruta: "/preguntas-frecuentes/",
    title: "Preguntas frecuentes, pediatra a domicilio | Nido Pediatría",
    description:
      "Resolvemos tus dudas sobre el pediatra a domicilio en Santiago: duración de la visita, reembolso, comunas, pagos y qué hacer en una urgencia. Revisa aquí.",
    ogTitulo: "Preguntas frecuentes",
  },
  privacidad: {
    ruta: "/politica-de-privacidad/",
    title: "Política de privacidad | Nido Pediatría",
    description:
      "Conoce cómo Nido Pediatría trata y protege tus datos personales conforme a la Ley 19.628 y la Ley 21.719 de Chile, y cómo ejercer tus derechos. Léela aquí.",
    ogTitulo: "Política de privacidad",
  },
  cookies: {
    ruta: "/politica-de-cookies/",
    title: "Política de cookies | Nido Pediatría",
    description:
      "Mira qué cookies usa el sitio de Nido Pediatría, para qué sirven y cómo puedes aceptarlas, rechazarlas o cambiar tu preferencia cuando quieras. Léela aquí.",
    ogTitulo: "Política de cookies",
  },
  enlaces: {
    ruta: "/enlaces/",
    title: "Enlaces | Nido Pediatría",
    description:
      "Agenda una visita de pediatra a domicilio en Santiago, escríbenos por WhatsApp o revisa nuestros servicios. Todos los enlaces de Nido Pediatría aquí.",
    ogTitulo: "Pediatra a domicilio en Santiago",
    noindex: true,
  },
  noEncontrada: {
    ruta: "/404/",
    title: "Página no encontrada | Nido Pediatría",
    description:
      "No encontramos la página que buscas. Vuelve al inicio de Nido Pediatría para agendar una visita de pediatra a domicilio en Santiago o escribirnos ahora.",
    ogTitulo: "Pediatra a domicilio en Santiago",
    noindex: true,
  },
} satisfies Record<string, PaginaSEO>;

/** Todas las páginas con imagen OG (clave → título OG). */
export const ogPaginas: { slug: string; titulo: string }[] = [
  ...Object.entries(paginas).map(([slug, p]) => ({ slug, titulo: p.ogTitulo })),
  ...servicios.map((s) => ({ slug: s.slug, titulo: s.h1 })),
];
