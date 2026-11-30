/** Requisitos en el hogar para la atención a domicilio. Se muestran en Inicio, servicios y preguntas frecuentes. */
import type { IconName } from "./iconos";

export const requisitosVisita: { icon: IconName; titulo: string; texto: string }[] = [
  { icon: "users", titulo: "Un adulto responsable", texto: "Presente durante toda la visita." },
  { icon: "droplet", titulo: "Baño con agua potable", texto: "Con jabón y toalla limpia o de papel, para lavarse las manos antes y después de la revisión." },
  { icon: "bed", titulo: "Espacio para recostarse", texto: "Un lugar donde tu hijo pueda recostarse cómodamente." },
  { icon: "sun", titulo: "Buena iluminación", texto: "Luz natural o una habitación bien iluminada para evaluarlo correctamente." },
  { icon: "paw", titulo: "Mascotas controladas", texto: "En otra habitación o bajo control durante la visita." },
  { icon: "volumeOff", titulo: "Un espacio tranquilo", texto: "Con poco ruido: televisión y música apagadas." },
];

/** Versión en una sola frase, para preguntas frecuentes y datos estructurados. */
export const requisitosTexto =
  "Para la atención a domicilio necesitamos: un adulto responsable presente durante toda la visita; acceso a un baño con agua potable, jabón y toalla limpia o de papel para lavarse las manos antes y después de la revisión; un espacio donde el niño pueda recostarse cómodamente; luz natural o una habitación bien iluminada; mascotas controladas o en otra habitación, y un espacio tranquilo, con poco ruido.";
