export interface Question {
  id: number;
  pregunta: string;
  respuestaCorrecta: string;
  respuestasIncorrectas: string[];
  tiempoLimite: number; // en segundos
}

export const questionsData: Question[] = [
  {
    id: 1,
    pregunta: "¿Cuál es el método anticonceptivo más efectivo para prevenir el VIH?",
    respuestaCorrecta: "El condón",
    respuestasIncorrectas: ["Píldora anticonceptiva", "Dispositivo intrauterino", "Ligadura de trompas"],
    tiempoLimite: 15,
  },
  {
    id: 2,
    pregunta: "¿En qué órgano se desarrolla el feto durante el embarazo?",
    respuestaCorrecta: "El útero",
    respuestasIncorrectas: ["Los ovarios", "Las trompas de Falopio", "La vagina"],
    tiempoLimite: 15,
  },
  {
    id: 3,
    pregunta: "¿Cuánto tiempo dura el ciclo menstrual promedio en las mujeres?",
    respuestaCorrecta: "28 días",
    respuestasIncorrectas: ["21 días", "14 días", "35 días"],
    tiempoLimite: 15,
  },
  {
    id: 4,
    pregunta: "¿A qué se llama pubertad?",
    respuestaCorrecta: "Etapa de cambios físicos y maduración sexual",
    respuestasIncorrectas: ["Primer período menstrual", "Cambio de voz en hombres", "Aumento de altura"],
    tiempoLimite: 15,
  },
  {
    id: 5,
    pregunta: "¿Cuál es la edad recomendada para la primera relación sexual responsable?",
    respuestaCorrecta: "Cuando tienes madurez física y emocional",
    respuestasIncorrectas: ["A los 13 años", "A los 15 años", "No importa la edad"],
    tiempoLimite: 15,
  },
  {
    id: 6,
    pregunta: "¿Qué es el consentimiento sexual?",
    respuestaCorrecta: "Acuerdo voluntario e informado entre personas adultas",
    respuestasIncorrectas: ["Presión para tener relaciones", "Silencio de una persona", "Estar bajo influencia"],
    tiempoLimite: 15,
  },
  {
    id: 7,
    pregunta: "¿Cuál es una infección de transmisión sexual (ITS) prevenible?",
    respuestaCorrecta: "Gonorrea",
    respuestasIncorrectas: ["Resfriado común", "Gripe", "Asma"],
    tiempoLimite: 15,
  },
  {
    id: 8,
    pregunta: "¿Qué produce la glándula próstata en los hombres?",
    respuestaCorrecta: "Líquido seminal que protege los espermatozoides",
    respuestasIncorrectas: ["Hormonas femeninas", "Óvulos", "Leche materna"],
    tiempoLimite: 15,
  },
  {
    id: 9,
    pregunta: "¿Cuál es el propósito de la educación sexual integral?",
    respuestaCorrecta: "Promover salud, respetuosidad y toma de decisiones responsables",
    respuestasIncorrectas: ["Promover actividad sexual temprana", "Ocultar información", "Juzgar preferencias"],
    tiempoLimite: 15,
  },
  {
    id: 10,
    pregunta: "¿Qué es la identidad de género?",
    respuestaCorrecta: "La percepción personal que se tiene del propio género",
    respuestasIncorrectas: ["El sexo biológico al nacer", "La orientación sexual", "El rol social de un hombre"],
    tiempoLimite: 15,
  },
];
