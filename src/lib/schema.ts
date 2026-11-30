/** Datos estructurados JSON-LD (schema.org). Sin dirección física: atención a domicilio → areaServed. */
import { site, pendiente } from "../config/site";
import { servicios } from "../data/servicios";
import { absoluta, telefonoVisible } from "./links";
import type { FAQ } from "../data/faq";

const ID_NEGOCIO = `${site.dominio}/#consulta`;
const ID_DOCTORA = `${site.dominio}/la-doctora/#doctora`;
const ID_WEB = `${site.dominio}/#website`;

export function schemaNegocio(imagenRetrato: string, logo: string) {
  const sameAs = Object.values(site.redes).filter((v) => !pendiente(v));
  const tel = telefonoVisible();
  return {
    "@context": "https://schema.org",
    "@type": ["Physician", "MedicalBusiness"],
    "@id": ID_NEGOCIO,
    name: `${site.marca} Pediatría · ${site.doctora.nombreCorto}`,
    alternateName: `${site.marca} · ${site.bajada}`,
    description:
      "Pediatra a domicilio en Santiago de Chile. Control sano, enfermedades agudas, alergias alimentarias, patologías crónicas y nutrición infantil en tu casa.",
    url: `${site.dominio}/`,
    logo: new URL(logo, site.dominio).href,
    image: new URL(imagenRetrato, site.dominio).href,
    medicalSpecialty: "Pediatric",
    isAcceptingNewPatients: true,
    priceRange: site.precioConsulta,
    currenciesAccepted: "CLP",
    ...(tel ? { telephone: tel.replace(/\s/g, "") } : {}),
    ...(!pendiente(site.email) ? { email: site.email } : {}),
    areaServed: site.comunas.map((c) => ({
      "@type": "AdministrativeArea",
      name: `${c}, Santiago, Chile`,
    })),
    availableService: servicios.map((s) => ({
      "@type": s.schemaTipo,
      name: s.nombre,
      description: s.resumen,
      url: absoluta(`/servicios/${s.slug}/`),
    })),
    ...(site.horarioEstructurado.length
      ? {
          openingHoursSpecification: site.horarioEstructurado.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.dias.map((d) => `https://schema.org/${d}`),
            opens: h.abre,
            closes: h.cierra,
          })),
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    employee: { "@id": ID_DOCTORA },
  };
}

export function schemaDoctora(imagenRetrato: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": ID_DOCTORA,
    name: site.doctora.nombre,
    jobTitle: site.doctora.titulo,
    image: new URL(imagenRetrato, site.dominio).href,
    url: absoluta("/la-doctora/"),
    worksFor: { "@id": ID_NEGOCIO },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Universidad de Valparaíso" },
      { "@type": "CollegeOrUniversity", name: "Universidad Libre" },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Registro Nacional de Prestadores Individuales de Salud",
      recognizedBy: { "@type": "GovernmentOrganization", name: "Superintendencia de Salud de Chile" },
      identifier: site.doctora.registroSIS,
    },
    knowsLanguage: "es",
  };
}

export function schemaWebSite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID_WEB,
    url: `${site.dominio}/`,
    name: `${site.marca} Pediatría`,
    inLanguage: "es-CL",
    publisher: { "@id": ID_NEGOCIO },
  };
}

export function schemaBreadcrumbs(items: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nombre,
      item: absoluta(it.ruta),
    })),
  };
}

export function schemaFAQ(faqs: FAQ[]) {
  const validas = faqs.filter((f) => f.a && !f.todo);
  if (!validas.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validas.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
