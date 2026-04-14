import { Box, Typography, IconButton, Paper, TableBody, TableCell, TableContainer, TableHead, TableRow, Table, TextField, Pagination } from "@mui/material";
import { ArrowBack, EmojiEvents, Search, VolumeOff, VolumeUp } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect, useRef } from "react";
import { homeStyles } from "../styles/homeStyles";
import bgImage from "../assets/img/wallpaper.jpg";
import bgMusic from "../assets/sounds/Ranking.wav";

const rows = [
    { position: 1, name: 'Juan', questions: 18, time: '4m 32s', score: 2500 },
    { position: 2, name: 'María', questions: 16, time: '3m 58s', score: 2350 },
    { position: 3, name: 'Carlos', questions: 14, time: '3m 25s', score: 2100 },
    { position: 4, name: 'Sofia', questions: 12, time: '2m 50s', score: 1950 },
    { position: 5, name: 'Miguel', questions: 11, time: '2m 40s', score: 1800 },
    { position: 6, name: 'Ana', questions: 10, time: '2m 30s', score: 1650 },
    { position: 7, name: 'Pedro', questions: 9, time: '2m 15s', score: 1500 },
    { position: 8, name: 'Laura', questions: 8, time: '2m 05s', score: 1350 },
];

const getMedalColor = (position: number) => {
    switch (position) {
        case 1:
            return { bg: '#fbbf24', border: '#f59e0b', icon: '🥇' };
        case 2:
            return { bg: '#e5e7eb', border: '#9ca3af', icon: '🥈' };
        case 3:
            return { bg: '#fed7aa', border: '#fb923c', icon: '🥉' };
        default:
            return { bg: 'transparent', border: 'transparent', icon: '' };
    }
};

export default function Leaderboard() {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1); // 1-indexed para MUI Pagination
    const [searchTerm, setSearchTerm] = useState('');
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const ITEMS_PER_PAGE = 4;

    // Reproducir música de fondo
    useEffect(() => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.pause();
            } else {
                audioRef.current.volume = 0.3;
                audioRef.current.play().catch(() => {
                    // Silenciar error de autoplay
                });
            }
        }
    }, [isMuted]);

    // Limpiar audio al desmontar
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    // Filtrar datos por nombre
    const filteredRows = useMemo(() => {
        return rows.filter(row =>
            row.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    // Paginar datos filtrados
    const paginatedRows = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredRows.slice(startIndex, endIndex);
    }, [filteredRows, currentPage]);

    const totalPages = Math.ceil(filteredRows.length / ITEMS_PER_PAGE);

const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); // Reset to first page when searching
    };

    return (
        <Box
            sx={{
                ...homeStyles.container,
                flexDirection: 'column',
                justifyContent: 'flex-start',
                pt: 2,
                px: 3,
                pb: 4,
            }}
            style={homeStyles.backgroundStyle(bgImage)}
        >
            {/* Audio Background */}
            <audio
                ref={audioRef}
                src={bgMusic}
                loop
                autoPlay
            />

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

            {/* Mute Button */}
            <IconButton
                onClick={() => setIsMuted(!isMuted)}
                sx={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    backgroundColor: isMuted ? "rgba(255, 0, 0, 0.3)" : "rgba(0, 255, 0, 0.3)",
                    color: "#fff",
                    zIndex: 10,
                    "&:hover": {
                        backgroundColor: isMuted ? "rgba(255, 0, 0, 0.5)" : "rgba(0, 255, 0, 0.5)",
                    },
                }}
            >
                {isMuted ? <VolumeOff /> : <VolumeUp />}
            </IconButton>

            <Box sx={{ mb: 4, textAlign: 'center' }}>
                <EmojiEvents
                    sx={{
                        fontSize: '2.5rem',
                        color: '#fbbf24',
                        mb: 1,
                    }}
                />
                <Typography
                    sx={{
                        fontSize: '2.5rem',
                        fontWeight: 900,
                        fontFamily: '"Saira Stencil", sans-serif',
                        color: '#fff',
                        textShadow: '3px 3px 6px rgba(0,0,0,0.4)',
                    }}
                    variant="h1"
                >
                    Ranking de Campeones
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <TableContainer
                    component={Paper}
                    sx={{
                        maxWidth: 900,
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                        overflow: 'hidden',
                    }}
                >
                    <Table>
                        <TableHead>
                            {/* Search Row */}
                            <TableRow sx={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                                <TableCell colSpan={5} sx={{ py: 1.5 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Search sx={{ color: '#2563eb' }} />
                                        <TextField
                                            fullWidth
                                            placeholder="Buscar..."
                                            value={searchTerm}
                                            onChange={handleSearchChange}
                                            variant="standard"
                                            sx={{
                                                '& .MuiInput-root': {
                                                    fontSize: '0.95rem',
                                                    fontWeight: 600,
                                                },
                                                '& .MuiInput-underline:before': {
                                                    borderBottomColor: '#e5e7eb',
                                                },
                                                '& .MuiInput-underline:hover:before': {
                                                    borderBottomColor: '#2563eb',
                                                },
                                                '&.Mui-focused .MuiInput-underline:after': {
                                                    borderBottomColor: '#2563eb',
                                                },
                                            }}
                                            // InputProps={{
                                            //     disableUnderline: false,
                                            // }}
                                        />
                                    </Box>
                                </TableCell>
                            </TableRow>

                            {/* Header Row */}
                            <TableRow
                                sx={{
                                    backgroundColor: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                }}
                            >
                                <TableCell
                                    sx={{
                                        color: '#000000',
                                        fontWeight: 900,
                                        fontSize: '1rem',
                                        fontFamily: '"Saira Stencil", sans-serif',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        textAlign: 'center',
                                        py: 2,
                                    }}
                                >
                                    Lugar
                                </TableCell>
                                <TableCell
                                    sx={{
                                        color: '#000000',
                                        fontWeight: 900,
                                        fontSize: '1rem',
                                        fontFamily: '"Saira Stencil", sans-serif',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        py: 2,
                                    }}
                                >
                                    Jugador
                                </TableCell>
                                <TableCell
                                    sx={{
                                        color: '#000000',
                                        fontWeight: 900,
                                        fontSize: '1rem',
                                        fontFamily: '"Saira Stencil", sans-serif',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        textAlign: 'center',
                                        py: 2,
                                    }}
                                >
                                    Preguntas
                                </TableCell>
                                <TableCell
                                    sx={{
                                        color: '#000000',
                                        fontWeight: 900,
                                        fontSize: '1rem',
                                        fontFamily: '"Saira Stencil", sans-serif',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        textAlign: 'center',
                                        py: 2,
                                    }}
                                >
                                    Tiempo
                                </TableCell>
                                <TableCell
                                    sx={{
                                        color: '#000000',
                                        fontWeight: 900,
                                        fontSize: '1rem',
                                        fontFamily: '"Saira Stencil", sans-serif',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        textAlign: 'center',
                                        py: 2,
                                    }}
                                >
                                    Puntuación
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedRows.map((row) => {
                                const medal = getMedalColor(row.position);
                                return (
                                    <TableRow
                                        key={row.position}
                                        sx={{
                                            backgroundColor: medal.bg,
                                            borderLeft: `4px solid ${medal.border}`,
                                            '&:hover': {
                                                backgroundColor: medal.bg === 'transparent' ? '#f9fafb' : medal.bg,
                                            },
                                            transition: 'all 0.3s ease',
                                        }}
                                    >
                                        <TableCell
                                            sx={{
                                                fontWeight: 900,
                                                fontSize: '1.2rem',
                                                textAlign: 'center',
                                                color: row.position <= 3 ? '#1f2937' : '#666',
                                            }}
                                        >
                                            {medal.icon} {row.position}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                color: row.position <= 3 ? '#1f2937' : '#1f2937',
                                                fontFamily: '"Saira Stencil", sans-serif',
                                            }}
                                        >
                                            {row.name}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                textAlign: 'center',
                                                color: '#2563eb',
                                            }}
                                        >
                                            {row.questions}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: '1rem',
                                                textAlign: 'center',
                                                color: '#f59e0b',
                                                fontFamily: 'monospace',
                                            }}
                                        >
                                            {row.time}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 900,
                                                fontSize: '1.1rem',
                                                textAlign: 'center',
                                                color: '#16a34a',
                                                fontFamily: '"Saira Stencil", sans-serif',
                                            }}
                                        >
                                            {row.score}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* MUI Pagination */}
                <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    sx={{
                        mt: 3,
                        display: 'flex',
                        justifyContent: 'center',
                        '& .MuiPagination-ul': {
                            '& li button': {
                                fontWeight: 700,
                                fontSize: '0.95rem',
                                color: '#2563eb',
                                '&.Mui-selected': {
                                    backgroundColor: '#2563eb',
                                    color: '#fff',
                                },
                                '&:hover': {
                                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                                },
                            },
                        },
                    }}
                />
            </Box>
        </Box>
    );
}
