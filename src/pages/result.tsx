import { Box, Button, Typography, Divider, IconButton } from "@mui/material";
import { EmojiEvents, VolumeOff, VolumeUp } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { homeStyles } from "../styles/homeStyles";
import bgImage from "../assets/img/wallpaper.jpg";
import { useEffect, useRef, useState } from "react";
import bgSound from "../assets/sounds/defeat.mp3";

export default function Result() {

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


    const navigate = useNavigate();
    const location = useLocation();
    const {
        playerName = "Anónimo",
        score = 0,
        questionsAnswered = 0,
        timePlayedSeconds = 0,
    } = location.state || {};

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    };

    // Demo ranking position (in real app, this would come from database)
    const rankingPosition = Math.floor(Math.random() * 50) + 1;

    return (
        <Box
            sx={{
                ...homeStyles.container,
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
            }}
            style={homeStyles.backgroundStyle(bgImage)}
        >

            <IconButton
                onClick={handleToggleAudio}
                sx={homeStyles.audioButton}
            >
                {isMuted ? <VolumeOff /> : <VolumeUp />}
            </IconButton>


            {/* Ticket Panel */}
            <Box
                sx={{
                    backgroundColor: "#ffffff",
                    borderRadius: "10px",
                    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
                    overflow: "hidden",
                    maxWidth: 500,
                    mx: "auto",
                    width: "100%",
                    animation: "slideUp 0.6s ease-out",
                }}
            >
                {/* Ticket Header - Trophy */}
                <Box
                    sx={{
                        backgroundColor: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                        p: 3,
                        textAlign: "center",
                        color: "#fff",
                    }}
                >
                    <EmojiEvents
                        sx={{
                            fontSize: "3rem",
                            mb: 1,
                            color: "#fbbf24",
                            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
                        }}
                    />
                    <Typography
                        sx={{
                            fontSize: "1.8rem",
                            fontWeight: 900,
                            fontFamily: '"Saira Stencil", sans-serif',
                            color: "#000",
                        }}
                    >
                        ¡COMPLETADO!
                    </Typography>
                </Box>

                {/* Ticket Content */}
                <Box sx={{ p: 3 }}>
                    {/* Player Name */}
                    <Box sx={{ textAlign: "center", mb: 2 }}>
                        <Typography
                            sx={{
                                fontSize: "0.8rem",
                                color: "#999",
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                                fontWeight: 600,
                                mb: 0.5,
                            }}
                        >
                            Jugador
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: "1.8rem",
                                fontWeight: 900,
                                color: "#1f2937",
                                fontFamily: '"Saira Stencil", sans-serif',
                            }}
                        >
                            {playerName}
                        </Typography>
                    </Box>

                    <Divider sx={{ my: 2, backgroundColor: "#e5e7eb" }} />

                    {/* Game Stats */}
                    <Box sx={{ mb: 2 }}>
                        {/* Score */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                                pb: 2,
                                borderBottom: "1px solid #f0f0f0",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    color: "#666",
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                Puntuación
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.6rem",
                                    fontWeight: 900,
                                    color: "#16a34a",
                                    fontFamily: '"Saira Stencil", sans-serif',
                                }}
                            >
                                {score}
                            </Typography>
                        </Box>

                        {/* Questions Answered */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                                pb: 2,
                                borderBottom: "1px solid #f0f0f0",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    color: "#666",
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                Preguntas Respondidas
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.4rem",
                                    fontWeight: 900,
                                    color: "#2563eb",
                                    fontFamily: '"Saira Stencil", sans-serif',
                                }}
                            >
                                {questionsAnswered}
                            </Typography>
                        </Box>

                        {/* Time Played */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                                pb: 2,
                                borderBottom: "1px solid #f0f0f0",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    color: "#666",
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                Tiempo Jugado
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.2rem",
                                    fontWeight: 700,
                                    color: "#f59e0b",
                                    fontFamily: "monospace",
                                }}
                            >
                                {formatTime(timePlayedSeconds)}
                            </Typography>
                        </Box>

                        {/* Ranking Position */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: "0.9rem",
                                    color: "#666",
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                Posición en Ranking
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.4rem",
                                    fontWeight: 900,
                                    color: "#dc2626",
                                    fontFamily: '"Saira Stencil", sans-serif',
                                }}
                            >
                                #{rankingPosition}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 2, backgroundColor: "#e5e7eb" }} />

                    {/* Continue Button */}
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => navigate("/")}
                        sx={{
                            ...homeStyles.buttonPlay,
                            width: "100%",
                            py: 1.5,
                            fontSize: "1rem",
                        }}
                    >
                        Continuar al Inicio
                    </Button>
                </Box>
            </Box>

            <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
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
      `}</style>
        </Box>
    );
}
