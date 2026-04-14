import bgSound from "../assets/sounds/Home.mp3";
import bgImage from "../assets/img/wallpaper.jpg";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography, IconButton } from "@mui/material";
import { VolumeUp, VolumeOff } from "@mui/icons-material";
import { homeStyles, splitTextForAnimation } from "../styles/homeStyles";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const navigate = useNavigate();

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

  return (
    <Box
    sx={homeStyles.container}
    style={homeStyles.backgroundStyle(bgImage)}>
        
        <IconButton
          onClick={handleToggleAudio}
          sx={homeStyles.audioButton}
        >
          {isMuted ? <VolumeOff /> : <VolumeUp />}
        </IconButton>

        <Typography
        align="center"
        sx={homeStyles.title}
        variant="h1">
          {splitTextForAnimation('Zona ').map((item) => (
            <span key={item.index} style={homeStyles.letterSpan(item.index)}>
              {item.char}
            </span>
          ))}
          {splitTextForAnimation('Segura').map((item) => (
            <span key={item.index + 5} style={{...homeStyles.titleAccent, ...homeStyles.letterSpan(item.index + 5)}}>
              {item.char}
            </span>
          ))}
        </Typography>

        <Button
          variant='contained' 
          sx={homeStyles.buttonPlay}
          onClick={() => navigate('/game')}
        >
          Jugar
        </Button>
        
        <Button 
          variant="contained"
          sx={homeStyles.buttonLeaderboard}
          onClick={() => navigate('/table')}
        >
          Tabla de Clasificacion
        </Button>
    </Box>
  );
}