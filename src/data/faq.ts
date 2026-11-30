/** Preguntas frecuentes generales (Inicio y /preguntas-frecuentes). Los TODO se muestran como marcador visible. */
import { site, pendiente } from "../config/site";
import { comunasTexto } from "../lib/links";
import { requisitosTexto } from "./requisitos";

export interface FAQ { q: string; a: string; todo?: string }

export const faqGenerales: FAQ[] = [
  {
    q: "¿Cuánto dura la visita?",
    a: pendiente(site.duracionVisita)
      ? "La visita se hace con tiempo para conversar, examinar a tu hijo y resolver tus dudas sin apuro."
      : `La visita dura ${site.duracionVisita}, con tiempo para conversar, examinar a tu hijo y resolver tus dudas sin apuro.`,
    todo: pendiente(site.duracionVisita) ? "duración aproximada de la visita" : undefined,
  },
  {
    q: "¿Puedo pedir reembolso a mi Isapre o seguro?",
    a: "Al final de la visita te entregamos la boleta para que solicites el reembolso en tu Isapre o seguro complementario. El monto que te devuelvan depende de tu plan, así que te recomendamos consultarlo directamente con ellos.",
  },
  {
    q: "¿Hasta qué edad atienden?",
    a: `Atendemos ${site.edadAtencion}.`,
  },
  {
    q: "¿Qué se necesita en casa para la visita?",
    a: requisitosTexto,
  },
  {
    q: "¿Qué comunas cubren?",
    a: `Atendemos a domicilio en ${comunasTexto()}. Si vives en otra comuna, escríbenos y vemos si podemos ayudarte.`,
  },
  {
    q: "¿Cómo se paga?",
    a: pendiente(site.mediosDePago) ? "" : site.mediosDePago,
    todo: pendiente(site.mediosDePago) ? "medios de pago aceptados" : undefined,
  },
  {
    q: "¿Puedo anular mi hora?",
    a: `Sí. Como la hora se reserva y se paga en línea, tienes derecho a retracto según la Ley 19.496 sobre Protección de los Derechos de los Consumidores: puedes anularla sin indicar el motivo dentro de los 10 días siguientes a la reserva, siempre que sea antes de la visita. Te devolvemos el total pagado, en un plazo máximo de 45 días. Para anular, escríbenos por WhatsApp o a ${site.email}.`,
  },
  {
    q: "¿Qué hago si es una urgencia?",
    a: "Si tu hijo tiene dificultad para respirar, convulsiones o decaimiento importante, acude de inmediato a urgencias o llama al 131.",
  },
];

/** Preguntas adicionales que solo aparecen en /preguntas-frecuentes */
export const faqExtra: FAQ[] = [
  {
    q: "¿Cuánto cuesta la consulta a domicilio?",
    a: `El valor de la consulta a domicilio es ${site.precioConsulta}.`,
  },
  {
    q: "¿En qué horario atienden?",
    a: pendiente(site.horario) ? "" : `${site.horario.replace(" · ", ". ")}.`,
    todo: pendiente(site.horario) ? "horario de atención" : undefined,
  },
  {
    q: "¿Cómo agendo una hora?",
    a: "Puedes elegir día y hora en la agenda online, disponible las 24 horas, o escribirnos por WhatsApp. Te confirmamos la visita antes de ir a tu casa.",
  },
  {
    q: "¿Qué documentos debo tener a mano?",
    a: "El carnet de control y de vacunas, y los exámenes, informes o medicamentos que tu hijo esté usando.",
  },
  {
    q: "¿Entregan receta?",
    a: "Sí. Si tu hijo necesita medicamentos, recibes una receta electrónica con las indicaciones.",
  },
];
