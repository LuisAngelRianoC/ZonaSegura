/**
 * Utility para mezclar respuestas aleatoriamente
 * @param correctAnswer - La respuesta correcta
 * @param wrongAnswers - Array con las 3 respuestas erróneas
 * @returns Array de 4 respuestas mezcladas aleatoriamente
 */
export const shuffleAnswers = (correctAnswer: string, wrongAnswers: string[]) => {
  if (wrongAnswers.length !== 3) {
    throw new Error('Se requieren exactamente 3 respuestas incorrectas');
  }

  // Crear array con todas las respuestas incluso la correcta
  const allAnswers = [correctAnswer, ...wrongAnswers];

  // Mezclar usando Fisher-Yates
  for (let i = allAnswers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
  }

  return allAnswers;
};

/**
 * Interface para una respuesta
 */
export interface Answer {
  text: string;
  isCorrect: boolean;
}

/**
 * Crear array de respuestas con indicador de corrección
 */
export const createAnswerObjects = (
  correctAnswer: string,
  wrongAnswers: string[]
): Answer[] => {
  const shuffled = shuffleAnswers(correctAnswer, wrongAnswers);
  
  return shuffled.map((answer) => ({
    text: answer,
    isCorrect: answer === correctAnswer,
  }));
};
