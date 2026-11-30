/**
 * Contenido de las páginas de servicio.
 * REVISAR: todo el contenido clínico es un borrador general y debe ser validado por la doctora.
 */
import type { IconName } from "./tipos";

export interface Servicio {
  slug: string;
  /** Nombre corto para tarjetas, menús y breadcrumbs */
  nombre: string;
  icon: IconName;
  /** Texto de la tarjeta en Inicio */
  resumen: string;
  seo: { title: string; description: string };
  h1: string;
  intro: string[];
  incluye: string[];
  cuandoConsultar: { intro: string; items: string[] };
  visita: string[];
  /** Aviso destacado (p. ej., signos de alarma) */
  aviso?: string;
  faqs: { q: string; a: string }[];
  whatsappMensaje: string;
  /** Tipo schema.org: MedicalProcedure o MedicalTherapy */
  schemaTipo: "MedicalProcedure" | "MedicalTherapy";
}

export const servicios: Servicio[] = [
  {
    slug: "control-sano-a-domicilio",
    nombre: "Control sano",
    icon: "growth",
    resumen: "Crecimiento y desarrollo, peso y talla, vacunas al día y orientación en cada etapa.",
    seo: {
      title: "Control sano a domicilio en Santiago | Nido Pediatría",
      description:
        "Control sano a domicilio en Santiago con pediatra especialista: crecimiento, desarrollo, vacunas y orientación en casa. Agenda tu visita online hoy.",
    },
    h1: "Control sano a domicilio en Santiago",
    intro: [
      "El control sano es la consulta que se hace cuando tu hijo o hija está bien. Sirve para revisar que esté creciendo y desarrollándose como corresponde a su edad, adelantarse a problemas y resolver todas esas dudas que van apareciendo en el día a día.",
      "Hacerlo en casa tiene ventajas concretas: tu guagua no tiene que salir con frío ni esperar junto a otros niños enfermos, y la doctora puede ver cómo duerme, cómo come y cómo se mueve en su propio ambiente, sin el estrés de una consulta.",
    ],
    incluye: [
      "Medición de peso, talla y, en los más pequeños, perímetro de la cabeza, y su registro en las curvas de crecimiento.",
      "Evaluación del desarrollo: movimientos, lenguaje, juego y relación con los demás, según la edad.",
      "Examen físico completo, de la cabeza a los pies.",
      "Revisión del carnet de vacunas según el calendario del Programa Nacional de Inmunizaciones, con orientación sobre las que vienen.",
      "Orientación sobre alimentación, lactancia, sueño, juego, pantallas y prevención de accidentes en el hogar.",
      "Indicaciones por escrito y, si hace falta, órdenes de exámenes o derivación a otro especialista.",
    ],
    cuandoConsultar: {
      intro:
        "Los controles son más seguidos en los primeros meses y se van espaciando con los años. La doctora te indicará la frecuencia adecuada para tu hijo, pero estos son buenos momentos para agendar:",
      items: [
        "Durante las primeras semanas de vida del recién nacido.",
        "Antes de empezar la alimentación complementaria (alrededor de los 6 meses).",
        "Si sientes que algo de su desarrollo no va al ritmo esperado: no gatea, no camina, habla poco.",
        "Antes de entrar a la sala cuna, al jardín o al colegio.",
        "Cuando no ha tenido un control en mucho tiempo y quieres ponerte al día.",
      ],
    },
    visita: [
      "Llegamos a tu casa a la hora que elegiste en la agenda. La visita parte con una conversación tranquila: cómo ha estado, cómo come y duerme, y qué dudas tienes. Te recomendamos anotarlas antes para que no se te olvide ninguna.",
      "Luego viene el examen y las mediciones, idealmente con tu hijo en un lugar cómodo y abrigado. Al final revisamos el carnet de vacunas, te explico los resultados y te dejo indicaciones claras para la próxima etapa.",
      "Ten a mano el carnet de control y de vacunas, y los exámenes o informes anteriores si los hay.",
    ],
    faqs: [
      {
        q: "¿Cada cuánto hay que hacer el control sano?",
        a: "Depende de la edad. En el primer año los controles son más frecuentes y después se van espaciando. En la visita la doctora te indicará cuándo corresponde el siguiente.",
      },
      {
        q: "¿Ponen vacunas en el control sano a domicilio?",
        a: "En la visita revisamos el carnet y te orientamos sobre las vacunas que corresponden según el calendario del Programa Nacional de Inmunizaciones. Las vacunas del programa se administran en los vacunatorios autorizados.",
      },
      {
        q: "¿Sirve el control sano a domicilio si mi hijo ya tiene pediatra?",
        a: "Sí. Puedes usarlo como control habitual o para una segunda mirada. Si tu hijo tiene informes previos, tenlos a mano para que la evaluación sea más completa.",
      },
    ],
    whatsappMensaje: "Hola Capi, quiero consultar por control sano a domicilio.",
    schemaTipo: "MedicalProcedure",
  },
  {
    slug: "pediatra-a-domicilio-enfermedades-agudas",
    nombre: "Enfermedades agudas",
    icon: "thermometer",
    resumen:
      "Fiebre, tos, dolor de oído, diarrea, vómitos o problemas de piel. Evaluación en casa, sin exponer a tu hijo a la sala de espera.",
    seo: {
      title: "Enfermedades agudas a domicilio en Santiago | Nido Pediatría",
      description:
        "Pediatra a domicilio en Santiago para fiebre, tos, dolor de oído, diarrea o vómitos. Evaluación en casa, sin salas de espera. Agenda online o escríbenos.",
    },
    h1: "Pediatra a domicilio para enfermedades agudas en Santiago",
    intro: [
      "Cuando tu hijo amanece con fiebre o pasa la noche tosiendo, lo último que quieres es abrigarlo, subirlo al auto y esperar horas en una sala llena de otros niños enfermos. Para muchas de estas situaciones, una evaluación pediátrica en casa es suficiente para saber qué tiene y cómo cuidarlo.",
      "La Dra. Angela Acosta tiene experiencia en urgencias pediátricas y atención primaria. En la visita evalúa a tu hijo con calma, te explica qué está pasando y te deja un plan claro para los próximos días.",
    ],
    incluye: [
      "Conversación sobre cómo empezaron los síntomas, qué ha comido y tomado y qué remedios ha recibido.",
      "Examen físico completo, incluida la revisión de oídos, garganta y pulmones.",
      "Diagnóstico y explicación en palabras simples.",
      "Indicaciones de tratamiento y receta electrónica cuando corresponde.",
      "Signos de alarma por escrito: qué observar y cuándo consultar de nuevo.",
      "Orden de exámenes o derivación a un servicio de urgencia si la evaluación lo requiere.",
    ],
    cuandoConsultar: {
      intro: "Algunos motivos frecuentes para pedir una visita:",
      items: [
        "Fiebre que te preocupa o que dura más de lo esperado.",
        "Tos, mocos, dolor de garganta o de oído.",
        "Diarrea o vómitos, en especial si te preocupa que se deshidrate.",
        "Manchas, ronchas o irritaciones en la piel.",
        "Dolor de guata, decaimiento o falta de apetito que no se explica.",
      ],
    },
    aviso:
      "Si tu hijo tiene dificultad para respirar, labios morados, convulsiones, decaimiento importante o no responde como siempre, no esperes la visita: acude de inmediato a un servicio de urgencia o llama al 131.",
    visita: [
      "Agendas la hora en línea o nos escribes por WhatsApp para coordinar. Antes de la visita, anota la temperatura que ha tenido y los remedios que le has dado, con la dosis y la hora.",
      "En la casa, la doctora conversa contigo y examina a tu hijo donde esté más cómodo, incluso en su cama. Si necesita exámenes de laboratorio o imágenes, te deja la orden y te explica dónde hacerlos.",
      "Al final te quedas con un diagnóstico, un tratamiento y una lista de señales de alerta. También recibes la boleta para que puedas pedir el reembolso según tu plan.",
    ],
    faqs: [
      {
        q: "¿La atención a domicilio reemplaza a la urgencia?",
        a: "No. La visita a domicilio es para cuadros que pueden evaluarse en casa. Si hay dificultad para respirar, convulsiones o decaimiento importante, acude a urgencias o llama al 131.",
      },
      {
        q: "¿Qué pasa si mi hijo necesita exámenes?",
        a: "La doctora te deja la orden y te orienta sobre dónde hacerlos. Una vez que tengas los resultados, te explicamos cómo seguir.",
      },
      {
        q: "¿Me dan receta?",
        a: "Sí. Si tu hijo necesita medicamentos, recibes una receta electrónica con las indicaciones de dosis y duración.",
      },
    ],
    whatsappMensaje: "Hola Capi, mi hijo/a está enfermo y quiero agendar una visita a domicilio.",
    schemaTipo: "MedicalProcedure",
  },
  {
    slug: "alergias-alimentarias-ninos",
    nombre: "Alergias alimentarias",
    icon: "allergy",
    resumen:
      "Diagnóstico, manejo y un plan de alimentación seguro, por ejemplo en la alergia a la proteína de leche de vaca.",
    seo: {
      title: "Alergias alimentarias a domicilio, Santiago | Nido Pediatría",
      description:
        "Evaluación de alergias alimentarias en niños a domicilio en Santiago, como la alergia a la proteína de leche de vaca. Plan de alimentación seguro. Agenda.",
    },
    h1: "Alergias alimentarias en niños: evaluación a domicilio en Santiago",
    intro: [
      "Las alergias alimentarias son cada vez más conocidas, y también generan muchas dudas. ¿Es alergia o es otra cosa? ¿Hay que sacar ese alimento? ¿Para siempre? Una evaluación pediátrica cuidadosa ayuda a distinguir qué está pasando y evita restricciones innecesarias, que pueden afectar el crecimiento.",
      "En lactantes, una de las más frecuentes es la alergia a la proteína de leche de vaca (APLV). En niños mayores pueden aparecer reacciones al huevo, al maní, a los frutos secos o a los mariscos, entre otros.",
    ],
    incluye: [
      "Historia detallada: qué comió, cuánto, cuánto tardó en aparecer la reacción y cómo fue.",
      "Examen físico y evaluación del crecimiento.",
      "Orientación sobre si corresponden exámenes y cuáles.",
      "Plan de alimentación por escrito, adaptado a la edad de tu hijo y a la lactancia si corresponde.",
      "Indicaciones para leer etiquetas y evitar exposiciones accidentales en la casa, el jardín o el colegio.",
      "Plan de acción ante una reacción y derivación a un especialista cuando es necesario.",
    ],
    cuandoConsultar: {
      intro: "Conviene consultar si notas que, después de comer cierto alimento, tu hijo presenta:",
      items: [
        "Ronchas, picazón o hinchazón de labios o párpados.",
        "Vómitos o diarrea repetidos.",
        "Sangre o mucosidad en las deposiciones de un lactante.",
        "Cólicos intensos, irritabilidad o rechazo a comer.",
        "Eccema difícil de controlar o que empeora con ciertas comidas.",
      ],
    },
    aviso:
      "Si después de comer un alimento tu hijo tiene dificultad para respirar, hinchazón de la cara o la lengua, vómitos repetidos o decaimiento, es una urgencia: acude de inmediato a un servicio de urgencia o llama al 131.",
    visita: [
      "Para la visita, te pedimos que anotes qué alimentos sospechas, cuándo ocurrieron las reacciones y, si tienes, fotos de las ronchas o de las deposiciones. También sirven los exámenes o informes anteriores.",
      "La doctora revisa la historia contigo, examina a tu hijo y te explica las posibilidades. No es recomendable retirar alimentos de la dieta sin una evaluación: muchas veces se sacan alimentos que el niño sí tolera, y eso limita su nutrición.",
      "Si se confirma la sospecha, te vas con un plan claro de qué evitar, qué reemplazar y cómo hacer el seguimiento.",
    ],
    faqs: [
      {
        q: "¿La alergia a la proteína de leche de vaca es para siempre?",
        a: "En muchos niños se supera con el tiempo, pero cada caso es distinto. La doctora te indicará cuándo y cómo reevaluar la tolerancia, siempre con supervisión médica.",
      },
      {
        q: "Si doy pecho, ¿tengo que dejar la leche?",
        a: "No siempre. Depende de la evaluación de tu hijo. Si corresponde un cambio en tu alimentación, te orientamos para hacerlo de forma segura y sin afectar la lactancia.",
      },
      {
        q: "¿Puedo sacar un alimento por mi cuenta para ver si mejora?",
        a: "Es mejor consultar antes. Retirar alimentos sin evaluación puede generar carencias nutricionales y hacer más difícil llegar a un diagnóstico.",
      },
    ],
    whatsappMensaje: "Hola Capi, quiero consultar por una evaluación de alimentación de mi hijo/a.",
    schemaTipo: "MedicalTherapy",
  },
  {
    slug: "enfermedades-cronicas-infantiles",
    nombre: "Patologías crónicas",
    icon: "heartPulse",
    resumen:
      "Acompañamiento del asma, el reflujo, la dermatitis y otras condiciones de larga duración.",
    seo: {
      title: "Enfermedades crónicas en niños, Santiago | Nido Pediatría",
      description:
        "Seguimiento pediátrico a domicilio en Santiago para asma, reflujo, dermatitis y otras enfermedades crónicas infantiles. Agenda tu visita con la doctora.",
    },
    h1: "Seguimiento de enfermedades crónicas infantiles a domicilio en Santiago",
    intro: [
      "Cuando un niño tiene una condición de larga duración, la familia necesita algo más que una consulta puntual: necesita un pediatra que conozca su historia, que coordine con los especialistas y que ayude a que el tratamiento funcione en la vida real.",
      "Las visitas a domicilio permiten hacer ese seguimiento sin interrumpir tanto la rutina de tu hijo ni la tuya, y ver de primera mano cómo se aplican los tratamientos en casa.",
    ],
    incluye: [
      "Revisión de la historia clínica, los informes de especialistas y los tratamientos actuales.",
      "Examen físico y control del crecimiento.",
      "Revisión práctica del tratamiento en casa: por ejemplo, la técnica del inhalador con aerocámara en el asma o la rutina de cuidado de la piel en la dermatitis.",
      "Plan de acción por escrito para las crisis o los empeoramientos.",
      "Coordinación con otros especialistas cuando corresponde.",
      "Orientación sobre la cobertura de tu plan de salud.",
    ],
    cuandoConsultar: {
      intro: "Algunas condiciones en las que acompañamos a las familias:",
      items: [
        "Asma y bronquitis obstructivas a repetición.",
        "Reflujo gastroesofágico.",
        "Dermatitis atópica.",
        "Estreñimiento crónico.",
        "Otras condiciones de larga duración que requieren controles periódicos.",
      ],
    },
    aviso:
      "Si tu hijo tiene una crisis con dificultad para respirar que no mejora con su tratamiento de rescate, acude de inmediato a un servicio de urgencia o llama al 131.",
    visita: [
      "En la primera visita revisamos con calma toda la historia: cuándo empezó, qué tratamientos ha recibido, cómo le ha ido y qué es lo que más te preocupa. Ten a mano los informes, los exámenes y los medicamentos que usa.",
      "La doctora examina a tu hijo, revisa cómo se están usando los tratamientos y ajusta lo necesario. Muchas veces, pequeños cambios en la técnica o en la rutina hacen una gran diferencia.",
      "Acordamos la frecuencia de los controles y te quedas con un plan escrito para saber qué hacer si los síntomas empeoran.",
    ],
    faqs: [
      {
        q: "¿La visita reemplaza al especialista que ya lo trata?",
        a: "No. El seguimiento pediátrico complementa al especialista: ayuda a coordinar, a mantener el tratamiento al día y a detectar a tiempo cuando algo cambia.",
      },
      {
        q: "¿Cada cuánto son los controles?",
        a: "Depende de la condición y de cómo esté tu hijo. Lo definimos en la primera visita y lo vamos ajustando.",
      },
      {
        q: "¿Tengo que preparar algo para la visita?",
        a: "Ten a mano los informes, los exámenes recientes y los medicamentos, incluidos los inhaladores y la aerocámara si los usa.",
      },
    ],
    whatsappMensaje: "Hola Capi, quiero consultar por seguimiento pediátrico a domicilio.",
    schemaTipo: "MedicalTherapy",
  },
  {
    slug: "nutricion-infantil",
    nombre: "Asesoría en nutrición",
    icon: "apple",
    resumen:
      "Lactancia, introducción de sólidos, niños que no quieren comer y hábitos saludables para toda la familia.",
    seo: {
      title: "Nutrición infantil a domicilio en Santiago | Nido Pediatría",
      description:
        "Asesoría en nutrición infantil a domicilio en Santiago: lactancia, introducción de sólidos, niños que no quieren comer y hábitos sanos. Agenda tu visita.",
    },
    h1: "Asesoría en nutrición infantil a domicilio en Santiago",
    intro: [
      "La alimentación es una de las mayores fuentes de dudas en la crianza: si la leche le alcanza, cuándo y cómo partir con las papillas, qué hacer cuando no quiere comer nada que no sea pan. Las respuestas cambian con cada etapa, y no siempre los consejos de internet aplican a tu hijo.",
      "En una visita a domicilio, la doctora puede ver la rutina real de comidas en tu casa y darte recomendaciones prácticas, pensadas para tu familia.",
    ],
    incluye: [
      "Evaluación del crecimiento con peso, talla y curvas de referencia.",
      "Apoyo en la lactancia: posición, acople y dudas frecuentes.",
      "Guía para la introducción de sólidos: cuándo empezar, cómo avanzar y qué alimentos ofrecer.",
      "Estrategias para niños selectivos o que comen poco.",
      "Orientación sobre hábitos saludables, colaciones y bebidas.",
      "Indicaciones por escrito y, si corresponde, exámenes o derivación.",
    ],
    cuandoConsultar: {
      intro: "Puede ser un buen momento para una asesoría si:",
      items: [
        "Estás amamantando y tienes dudas o dificultades.",
        "Se acerca el momento de empezar con la comida, alrededor de los 6 meses.",
        "Tu hijo come muy pocos alimentos o las comidas se volvieron una batalla.",
        "Te preocupa su peso, porque te parece alto o bajo para su edad.",
        "Quieres ordenar los hábitos de alimentación de toda la familia.",
      ],
    },
    visita: [
      "Antes de la visita puedes anotar qué come tu hijo en un día normal, a qué hora y en qué cantidad. Esa información ayuda mucho a entender el panorama completo.",
      "La doctora evalúa el crecimiento, conversa contigo sobre la rutina de comidas y, si es una guagua, puede observar una toma o una comida. Con eso arma recomendaciones concretas y realistas.",
      "Te quedas con un plan escrito por etapas y con claridad sobre cuándo vale la pena hacer un nuevo control.",
    ],
    faqs: [
      {
        q: "¿A qué edad se empieza con la comida sólida?",
        a: "En general, alrededor de los 6 meses, cuando el lactante muestra señales de estar preparado. La doctora evalúa a tu hijo y te orienta sobre el mejor momento y la mejor forma de partir.",
      },
      {
        q: "Mi hijo no quiere comer. ¿Es normal?",
        a: "Muchos niños pasan por etapas de selectividad. En la visita evaluamos su crecimiento y te damos estrategias para que la hora de comer sea más tranquila.",
      },
      {
        q: "¿La asesoría sirve para toda la familia?",
        a: "Sí. Los hábitos se aprenden en casa, así que muchas recomendaciones son para toda la familia, adaptadas a la edad de cada niño.",
      },
    ],
    whatsappMensaje: "Hola Capi, quiero consultar por asesoría en nutrición infantil.",
    schemaTipo: "MedicalTherapy",
  },
];
