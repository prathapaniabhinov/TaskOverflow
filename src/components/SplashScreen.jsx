import React from "react";
import { Box, Typography, Container } from "@mui/material";

export default function SplashScreen() {
    return (
        <Box
            sx={{
                margin: 0,
                // Deep radial gradient for a premium "studio" feel
                background: "radial-gradient(circle at 50% 50%, #1a1a2e 0%, #0b0b0b 100%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                width: "100vw",
                fontFamily: "'Inter', sans-serif",
                overflow: "hidden",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 9999,
            }}
        >
            {/* Background Decorative Glows */}
            <Box
                sx={{
                    position: "absolute",
                    width: "40vw",
                    height: "40vw",
                    background: "radial-gradient(circle, rgba(106, 92, 255, 0.05) 0%, transparent 70%)",
                    top: "-10%",
                    left: "-10%",
                    filter: "blur(60px)",
                    animation: "float 10s ease-in-out infinite alternate",
                    "@keyframes float": {
                        from: { transform: "translate(0, 0)" },
                        to: { transform: "translate(50px, 50px)" },
                    },
                }}
            />
            <Box
                sx={{
                    position: "absolute",
                    width: "35vw",
                    height: "35vw",
                    background: "radial-gradient(circle, rgba(255, 45, 85, 0.05) 0%, transparent 70%)",
                    bottom: "-5%",
                    right: "-5%",
                    filter: "blur(50px)",
                    animation: "floatReverse 12s ease-in-out infinite alternate",
                    "@keyframes floatReverse": {
                        from: { transform: "translate(0, 0)" },
                        to: { transform: "translate(-60px, -40px)" },
                    },
                }}
            />

            <Container
                maxWidth="sm"
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                {/* Logo Container with Glass Effect & Glow */}
                <Box
                    sx={{
                        position: "relative",
                        mb: 4,
                        "&::after": {
                            content: '""',
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "120%",
                            height: "120%",
                            background: "radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%)",
                            zIndex: -1,
                            animation: "pulse 3s ease-in-out infinite",
                            "@keyframes pulse": {
                                "0%, 100%": { opacity: 0.3, transform: "translate(-50%, -50%) scale(0.9)" },
                                "50%": { opacity: 0.6, transform: "translate(-50%, -50%) scale(1.1)" },
                            },
                        }
                    }}
                >
                    <Box
                        component="img"
                        src="/images/logo.png"
                        alt="Logo"
                        sx={{
                            width: "180px",
                            height: "auto",
                            filter: "drop-shadow(0 0 15px rgba(106, 92, 255, 0.4))",
                            animation: "iconEntrance 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
                            "@keyframes iconEntrance": {
                                from: { opacity: 0, transform: "scale(0.5) translateY(20px)" },
                                to: { opacity: 1, transform: "scale(1) translateY(0)" },
                            },
                        }}
                    />
                </Box>

                {/* Loading Content */}
                <Box sx={{ width: "100%", maxWidth: 280, textAlign: "center" }}>
                    <Typography
                        variant="overline"
                        sx={{
                            color: "rgba(255, 255, 255, 0.4)",
                            letterSpacing: "0.4em",
                            fontSize: "0.65rem",
                            fontWeight: 800,
                            display: "block",
                            mb: 1.5,
                            textTransform: "uppercase",
                            animation: "fadeInUp 0.8s ease-out 0.5s both",
                            "@keyframes fadeInUp": {
                                from: { opacity: 0, transform: "translateY(10px)" },
                                to: { opacity: 1, transform: "translateY(0)" },
                            }
                        }}
                    >
                        Initializing Workspace
                    </Typography>

                    <Box
                        sx={{
                            position: "relative",
                            height: 4,
                            width: "100%",
                            bgcolor: "rgba(255, 255, 255, 0.05)",
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: "0 0 20px rgba(0,0,0,0.5) inset",
                            animation: "fadeIn 1s ease-out 0.8s both",
                        }}
                    >
                        <Box
                            sx={{
                                height: "100%",
                                width: "0%",
                                background: "linear-gradient(90deg, #6a5cff 0%, #ff2d55 100%)",
                                borderRadius: 2,
                                boxShadow: "0 0 12px rgba(106, 92, 255, 0.6)",
                                animation: "loadProgress 3s cubic-bezier(0.65, 0.05, 0.36, 1) forwards",
                                "@keyframes loadProgress": {
                                    from: { width: "0%" },
                                    to: { width: "100%" },
                                }
                            }}
                        />
                    </Box>

                    <Typography
                        variant="caption"
                        sx={{
                            color: "rgba(255, 255, 255, 0.2)",
                            mt: 2,
                            display: "block",
                            fontSize: "0.6rem",
                            fontWeight: 500,
                            animation: "fadeIn 1.5s ease-out 1.2s both",
                            "@keyframes fadeIn": {
                                from: { opacity: 0 },
                                to: { opacity: 1 },
                            }
                        }}
                    >
                        v1.0.4 • Secure Connection Established
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
