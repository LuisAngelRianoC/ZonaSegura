import { Box, IconButton, Typography, LinearProgress } from "@mui/material";
import { ArrowBack, VolumeOff, VolumeUp } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { homeStyles } from "../styles/homeStyles";
import { questionsData } from "../data/questions";
import { createAnswerObjects } from "../lib/answerUtils";
import { AnswerOptions } from "../components/AnswerOptions";
import bgImage from "../assets/img/wallpaper.jpg";
import bgSound from "../assets/sounds/game.mp3";


export default function Game() {
    const navigate = useNavigate();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [totalPoints, setTotalPoints] = useState(0);
    const [timeLeft, setTimeLeft] = useState(questionsData[0].tiempoLimite);
    const [isAnswered, setIsAnswered] = useState(false);
    const [answers, setAnswers] = useState(
        createAnswerObjects(
            questionsData[0].respuestaCorrecta,
            questionsData[0].respuestasIncorrectas
        )
    );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(bgSound);
    audio.loop = true;
    audio.volume = 0.5;
    audio.play();
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleToggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play();
        setIsMuted(false);
      } else {
        audioRef.current.pause();
        setIsMuted(true);
      }
    }
  };

    const currentQuestion = questionsData[currentQuestionIndex % questionsData.length];
    const questionNumber = currentQuestionIndex + 1;

    const calculatePoints = (isCorrect: boolean, timeUsed: number) => {
        if (!isCorrect) return 0;

        const totalTime = currentQuestion.tiempoLimite;
        const timeRatio = (totalTime - timeUsed) / totalTime;
        const basePoints = 100;
        const bonusPoints = Math.max(0, Math.floor(timeRatio * 100));

        return basePoints + bonusPoints;
    };

    const handleAnswer = (isCorrect: boolean) => {
        const timeUsed = currentQuestion.tiempoLimite - timeLeft;
        const points = calculatePoints(isCorrect, timeUsed);
        const newTotalPoints = totalPoints + points;
        let correctAnswersCount = currentQuestionIndex;

        setIsAnswered(true);

        if (!isCorrect) {
            // Si responde mal, termina el juego
            // No incrementar correctAnswersCount
            setTimeout(() => {
                navigate("/name-entry", {
                    state: {
                        score: newTotalPoints,
                        questionsAnswered: correctAnswersCount
                    }
                });
            }, 1500);
            return;
        }

        // Si responde bien, incrementar contador
        correctAnswersCount = currentQuestionIndex + 1;
        setTotalPoints(newTotalPoints);

        setTimeout(() => {
            const nextIndex = currentQuestionIndex + 1;
            const nextQuestion = questionsData[nextIndex % questionsData.length];

            setCurrentQuestionIndex(nextIndex);
            setTimeLeft(nextQuestion.tiempoLimite);
            setIsAnswered(false);
            setAnswers(
                createAnswerObjects(
                    nextQuestion.respuestaCorrecta,
                    nextQuestion.respuestasIncorrectas
                )
            );
        }, 2000);
    };

    // Timer logic
    useEffect(() => {
        if (isAnswered) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    // Cuando se termina el tiempo, redirigir a name-entry
                    // No se contabiliza como pregunta respondida correctamente
                    setTimeout(() => {
                        navigate("/name-entry", {
                            state: {
                                score: totalPoints,
                                questionsAnswered: currentQuestionIndex
                            }
                        });
                    }, 100);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isAnswered, currentQuestionIndex, navigate, totalPoints]);

    const progressPercentage = (timeLeft / currentQuestion.tiempoLimite) * 100;
    const timerColor =
        timeLeft > 10 ? "#10b981" : timeLeft > 5 ? "#f59e0b" : "#ef4444";

    return (
        <Box
            sx={{
                ...homeStyles.container,
                flexDirection: "column",
                justifyContent: "flex-start",
                pt: 2,
                pb: 4,
            }}
            style={homeStyles.backgroundStyle(bgImage)}
        >

            <IconButton
                onClick={handleToggleAudio}
                sx={homeStyles.audioButton}
            >
                {isMuted ? <VolumeOff /> : <VolumeUp />}
            </IconButton>
            <IconButton
                onClick={() => navigate("/")}
                sx={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    backgroundColor: "#000",
                    color: "#fff",
                    "&:hover": {
                        backgroundColor: "#1f2937",
                    },
                }}
            >
                <ArrowBack />
            </IconButton>

            {/* Main Panel */}
            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    maxWidth: 900,
                    mx: "auto",
                    px: 2,
                }}
            >
                {/* White Panel */}
                <Box
                    sx={{
                        width: "100%",
                        backgroundColor: "#ffffff",
                        borderRadius: "10px",
                        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
                        overflow: "hidden",
                        animation: "fadeInScale 0.5s ease-out",
                    }}
                >
                    {/* Timer Bar */}
                    <Box sx={{ width: "100%", height: 8 }}>
                        <LinearProgress
                            variant="determinate"
                            value={progressPercentage}
                            sx={{
                                height: "100%",
                                backgroundColor: "rgba(200, 200, 200, 0.2)",
                                "& .MuiLinearProgress-bar": {
                                    backgroundColor: timerColor,
                                    transition: "all 0.3s ease",
                                },
                            }}
                        />
                    </Box>

                    {/* Header with Counter and Points */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            px: 4,
                            py: 3,
                            borderBottom: "2px solid #f0f0f0",
                            backgroundColor: "#fafafa",
                        }}
                    >
                        {/* Question Counter Left */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    fontWeight: "700",
                                    color: "#666",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                Pregunta
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.8rem",
                                    fontWeight: "900",
                                    color: "#2563eb",
                                    fontFamily: '"Saira Stencil", sans-serif',
                                }}
                            >
                                {questionNumber}
                            </Typography>
                        </Box>

                        {/* Time Left Center */}
                        <Box sx={{ textAlign: "center" }}>
                            <Typography
                                sx={{
                                    fontSize: "0.8rem",
                                    fontWeight: "700",
                                    color: "#999",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                    mb: 0.5,
                                }}
                            >
                                Tiempo
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.5rem",
                                    fontWeight: "900",
                                    color: timerColor,
                                    fontFamily: "monospace",
                                    transition: "color 0.3s ease",
                                }}
                            >
                                {timeLeft}s
                            </Typography>
                        </Box>

                        {/* Points Right */}
                        <Box sx={{ textAlign: "right" }}>
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    fontWeight: "700",
                                    color: "#666",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                    mb: 0.5,
                                }}
                            >
                                Puntos
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.8rem",
                                    fontWeight: "900",
                                    color: "#16a34a",
                                    fontFamily: '"Saira Stencil", sans-serif',
                                }}
                            >
                                {totalPoints}
                            </Typography>
                        </Box>
                    </Box>

                    {/* Question Content */}
                    <Box sx={{ p: 4, textAlign: "center" }}>
                        {/* Question Text */}
                        <Typography
                            sx={{
                                fontSize: "1.4rem",
                                fontWeight: "700",
                                color: "#1f2937",
                                mb: 4,
                                fontFamily: '"Saira Stencil", sans-serif',
                                lineHeight: 1.4,
                            }}
                        >
                            {currentQuestion.pregunta}
                        </Typography>

                        {/* Answer Options */}
                        <Box sx={{ display: "flex", justifyContent: "center" }}>
                            <AnswerOptions
                                key={currentQuestionIndex}
                                respuesta={answers}
                                onRespuesta={handleAnswer}
                                disabled={isAnswered}
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Inject animation */}
            <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        @keyframes fadeInOut {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
        </Box>
    );
}
