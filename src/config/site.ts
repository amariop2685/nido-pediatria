/**
 * Datos del negocio — ÚNICO lugar donde se editan teléfono, precio, comunas, enlaces, etc.
 * Cualquier valor que empiece con "TODO" se trata como "pendiente": no se publica como enlace
 * real ni se carga como script, y aparece en PENDIENTES.md.
 */
export const site = {
  marca: "Nido",
  bajada: "Pediatría a domicilio",
  dominio: "https://nidopediatria.cl", // dominio principal
  dominioSecundario: "pediatraencasa.cl", // TODO: confirmar compra; solo redirige al principal
  doctora: {
    nombre: "Dra. Angela María Acosta Palacio",
    nombreCorto: "Dra. Angela Acosta",
    titulo: "Médico Cirujano · Especialista en Pediatría",
    registroSIS: "370774", // Registro Superintendencia de Salud
    formacion: [
      "Especialista en Pediatría, Universidad de Valparaíso (2020–2023)",
      "Médico Cirujano, Universidad Libre (Colombia)",
      "Soporte Vital Avanzado Pediátrico PALS (American Heart Association), 2025",
      "Diplomado en Nutrición Pediátrica, Sociedad Chilena de Pediatría (en curso)",
      "Cursos SOCHIPE: lactancia materna, recién nacido, salud mental adolescente, reumatología pediátrica, asma y gastroenterología",
    ],
    experiencia:
      "Más de 12 años atendiendo niños en Chile, en urgencias, atención primaria y consulta ambulatoria.",
  },
  agendaUrl: "https://agendamiento.reservo.cl/makereserva/agenda/H0wY1Ae0C1PuN63h0g819A1976e4PX", // Reservo
  /** Pon true solo si comprobaste que la agenda acepta ?utm_... sin romperse. */
  agendaAceptaUtm: true, // probado el 2026-11-29: Reservo carga igual con ?utm_*
  whatsapp: "56958858725",
  whatsappMensaje: "Hola Capi, quiero agendar una visita de la Dra. Angela para mi hijo/a.",
  email: "hola@nidopediatria.cl",
  precioConsulta: "$70.000",
  horario: "Lunes a jueves de 18:30 a 20:00 · Sábados y domingos de 9:00 a 16:00",
  /**
   * Horario para Google (schema.org). Déjalo vacío hasta confirmar `horario`.
   * Ejemplo: [{ dias: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], abre: "09:00", cierra: "20:00" }]
   */
  horarioEstructurado: [
    { dias: ["Monday", "Tuesday", "Wednesday", "Thursday"], abre: "18:30", cierra: "20:00" },
    { dias: ["Saturday", "Sunday"], abre: "09:00", cierra: "16:00" },
  ] as { dias: string[]; abre: string; cierra: string }[],
  /** Duración aproximada de la visita. TODO: confirmar con la doctora. */
  duracionVisita: "al menos 30 minutos",
  /** Medios de pago aceptados. */
  mediosDePago: "El pago se hace por adelantado, en línea, al reservar tu hora en la agenda online.",
  /** Rango de edad que atiende la doctora. */
  edadAtencion: "desde recién nacidos hasta los 14 años",
  /** Anticipación mínima para anular una hora. */
  anulacionAnticipacion: "2 horas",
  comunas: ["Ñuñoa", "Providencia", "La Reina", "Las Condes", "Macul"],
  redes: {
    instagram: "https://www.instagram.com/nido_pediatria/",
    facebook: "TODO",
    tiktok: "TODO",
  },
  analytics: {
    ga4: "TODO: G-XXXX",
    metaPixel: "TODO",
    tiktokPixel: "TODO",
    googleSiteVerification: "TODO",
  },
};

/** true si el valor está pendiente (vacío o empieza con "TODO"). */
export const pendiente = (v?: string | null) => !v || v.trim().startsWith("TODO");

/** true si hay al menos un ID de analítica/píxel configurado (muestra banner de cookies). */
export const analiticaActiva = () =>
  !pendiente(site.analytics.ga4) || !pendiente(site.analytics.metaPixel) || !pendiente(site.analytics.tiktokPixel);
