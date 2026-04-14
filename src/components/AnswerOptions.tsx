import { Box, Button } from '@mui/material';
import { useState } from 'react';
import type { Answer } from '../lib/answerUtils';

interface AnswerOptionsProps {
  respuesta: Answer[];
  onRespuesta: (isCorrect: boolean) => void;
  disabled?: boolean;
}

export function AnswerOptions({ respuesta, onRespuesta, disabled = false }: AnswerOptionsProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleAnswerClick = (index: number) => {
    if (disabled || selectedAnswer !== null) return;

    setSelectedAnswer(index);
    onRespuesta(respuesta[index].isCorrect);
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 2,
        width: '100%',
        maxWidth: 600,
      }}
    >
      {respuesta.map((answer, index) => (
        <Button
          key={index}
          onClick={() => handleAnswerClick(index)}
          disabled={disabled || selectedAnswer !== null}
          sx={{
            padding: '16px 24px',
            fontSize: '1rem',
            fontWeight: '600',
            fontFamily: '"Saira Stencil", sans-serif',
            borderRadius: '12px',
            border: '3px solid #1e40af',
            backgroundColor: selectedAnswer === null ? '#2563eb' : (
              selectedAnswer === index
                ? respuesta[index].isCorrect ? '#16a34a' : '#dc2626'
                : '#2563eb'
            ),
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow: '0 6px 12px rgba(37, 99, 235, 0.3), inset 0 -4px 0 rgba(0,0,0,0.2)',
            position: 'relative',
            '&:hover': {
              backgroundColor: selectedAnswer === null ? '#1d4ed8' : (
                selectedAnswer === index
                  ? respuesta[index].isCorrect ? '#15803d' : '#b91c1c'
                  : '#2563eb'
              ),
              transform: selectedAnswer === null ? 'translateY(-4px)' : 'none',
              boxShadow: selectedAnswer === null
                ? '0 8px 16px rgba(37, 99, 235, 0.5), inset 0 -2px 0 rgba(0,0,0,0.3)'
                : '0 6px 12px rgba(37, 99, 235, 0.3), inset 0 -4px 0 rgba(0,0,0,0.2)',
            },
            '&:active': {
              transform: 'translateY(-1px)',
              boxShadow: '0 2px 4px rgba(37, 99, 235, 0.3), inset 0 -4px 0 rgba(0,0,0,0.2)',
            },
            '&:disabled': {
              cursor: selectedAnswer !== null ? 'not-allowed' : 'pointer',
              opacity: selectedAnswer === null ? 1 : (selectedAnswer === index ? 1 : 0.7),
            },
          }}
        >
          {answer.text}
        </Button>
      ))}
    </Box>
  );
}