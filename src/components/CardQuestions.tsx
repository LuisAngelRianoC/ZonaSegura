import { Card, CardContent, Typography } from "@mui/material";
import { AnswerOptions } from "./AnswerOptions";
import type { Answer } from "../lib/answerUtils";

interface CardQuestionsProps {
  pregunta: string;
  respuestas: Answer[];
  onRespuesta: (isCorrect: boolean) => void;
  disabled?: boolean;
}

export function CardQuestions({
  pregunta,
  respuestas,
  onRespuesta,
  disabled = false,
}: CardQuestionsProps) {
  return (
    <Card>
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
          {pregunta}
        </Typography>
        <AnswerOptions
          respuesta={respuestas}
          onRespuesta={onRespuesta}
          disabled={disabled}
        />
      </CardContent>
    </Card>
  );
}