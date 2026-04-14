import { Box, Button, TextField, Typography, IconButton } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { homeStyles } from "../styles/homeStyles";
import bgImage from "../assets/img/wallpaper.jpg";

export default function NameEntry() {
  const navigate = useNavigate();
  const location = useLocation();
  const { score = 0, questionsAnswered = 0 } = location.state || {};
  const [playerName, setPlayerName] = useState("");

  const handleContinue = () => {
    if (playerName.trim()) {
      navigate("/result", {
        state: {
          playerName: playerName.trim(),
          score,
          questionsAnswered,
          timePlayedSeconds: questionsAnswered * 15, // Approximate time
        },
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleContinue();
    }
  };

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
        onClick={() => navigate("/")}
        sx={{
          position: "absolute",
          top: 20,
          left: 20,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          color: "#fff",
          zIndex: 10,
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.3)",
          },
        }}
      >
        <ArrowBack />
      </IconButton>

      {/* White Panel */}
      <Box
        sx={{
          backgroundColor: "#ffffff",
          borderRadius: "10px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
          padding: 4,
          maxWidth: 500,
          mx: "auto",
          width: "100%",
          textAlign: "center",
          animation: "fadeInScale 0.5s ease-out",
        }}
      >
        <Typography
          sx={{
            fontSize: "2rem",
            fontWeight: 700,
            fontFamily: '"Saira Stencil", sans-serif',
            color: "#1f2937",
            mb: 2,
          }}
        >
          ¡Juego Terminado!
        </Typography>

        <Typography
          sx={{
            fontSize: "1rem",
            color: questionsAnswered === 0 ? "#dc2626" : "#666",
            mb: 4,
            fontWeight: questionsAnswered === 0 ? 700 : 500,
          }}
        >
          {questionsAnswered === 0
            ? "No respondiste correctamente ninguna pregunta"
            : `Respondiste ${questionsAnswered} pregunta${questionsAnswered !== 1 ? "s" : ""} correctamente`}
        </Typography>

        <Typography
          sx={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#2563eb",
            mb: 3,
          }}
        >
          Puntuación: {score} puntos
        </Typography>

        <Typography
          sx={{
            fontSize: "0.9rem",
            color: "#999",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            fontWeight: 600,
            mb: 2,
          }}
        >
          Ingresa tu nombre para el ranking
        </Typography>

        <TextField
          fullWidth
          placeholder="Tu nombre"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          onKeyPress={handleKeyPress}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              fontSize: "1.1rem",
              fontWeight: 600,
              fontFamily: '"Saira Stencil", sans-serif',
              "& fieldset": {
                borderColor: "#e5e7eb",
                borderWidth: 2,
              },
              "&:hover fieldset": {
                borderColor: "#2563eb",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#2563eb",
                borderWidth: 2,
              },
            },
          }}
          autoFocus
        />

        <Button
          fullWidth
          variant="contained"
          onClick={handleContinue}
          disabled={!playerName.trim()}
          sx={{
            ...homeStyles.buttonPlay,
            width: "100%",
            py: 1.5,
            fontSize: "1.1rem",
          }}
        >
          Ver Resultados
        </Button>
      </Box>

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
      `}</style>
    </Box>
  );
}
