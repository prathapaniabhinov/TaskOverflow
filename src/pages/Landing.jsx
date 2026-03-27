import {
    Box, Container, Typography, Chip, Button, Paper, IconButton, Tooltip,
} from "@mui/material";
import {
    TrendingUp as TrendingUpIcon,
    DarkMode as DarkModeIcon,
    LightMode as LightModeIcon,
    School as SchoolIcon,
    SupervisorAccount as SupervisorAccountIcon,
    AutoGraph as AutoGraphIcon
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useThemeMode } from "../ThemeContext";
import Pricing from "./Pricing";
import About from "./About";
import Templates from "./Templates";
import { useRef } from "react";

export default function Landing() {
    const navigate = useNavigate();
    const { mode, toggleMode } = useThemeMode();
    const isDark = mode === "dark";
    const pricingRef = useRef(null);
    const aboutRef = useRef(null);
    const templatesRef = useRef(null);

    const scrollToPricing = () => {
        pricingRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToAbout = () => {
        aboutRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToTemplates = () => {
        templatesRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Box sx={{ minHeight: "100vh", background: isDark ? "linear-gradient(135deg, #0f172a, #1e293b)" : "linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%)" }}>
            {/* Navbar */}
            <Box sx={{ px: 4, py: 0.5, display: "flex", alignItems: "center", justifyContent: "space-between", background: isDark ? "#1e293b" : "#fff", borderBottom: isDark ? "1px solid #334155" : "1px solid #e2e8f0", position: "sticky", top: 0, zIndex: 10 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <img src="/images/logo.png" alt="TaskOverflow Logo" style={{ height: 100, width: "auto", objectFit: "contain" }} />
                    {["Features", "About Us", "Templates", "Pricing"].map((label) => (
                        <Typography
                            key={label}
                            onClick={
                                label === "Features" ? () => navigate("/dashboard") :
                                    label === "Pricing" ? scrollToPricing :
                                        label === "About Us" ? scrollToAbout :
                                            label === "Templates" ? scrollToTemplates :
                                                undefined
                            }
                            sx={{ cursor: "pointer", fontSize: "1.15rem", color: "text.primary", "&:hover": { color: "#3b82f6" } }}
                        >
                            {label}
                        </Typography>
                    ))}
                </Box>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                        <IconButton onClick={toggleMode} size="small">
                            {isDark ? <LightModeIcon sx={{ color: "#facc15" }} /> : <DarkModeIcon sx={{ color: "#64748b" }} />}
                        </IconButton>
                    </Tooltip>
                    <Button variant="outlined" onClick={() => navigate("/login")} sx={{ borderRadius: 2, fontWeight: 600 }}>
                        Sign In
                    </Button>
                    <Button variant="contained" onClick={() => navigate("/signup")} sx={{ borderRadius: 2, fontWeight: 600, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
                        Get Started
                    </Button>
                </Box>
            </Box>

            <Container maxWidth="xl" sx={{ py: 6 }}>
                {/* Hero */}
                <Box sx={{ textAlign: "center", mb: 8 }}>
                    <Chip label="🚀 Task Management Reimagined" sx={{ mb: 3, bgcolor: "rgba(59,130,246,0.1)", color: "#3b82f6", fontWeight: 600 }} />
                    <Typography variant="h2" fontWeight={800} sx={{ mb: 2, background: isDark ? "linear-gradient(135deg, #f1f5f9 0%, #3b82f6 50%, #8b5cf6 100%)" : "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        Manage Tasks<br />Like a Pro
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: "auto" }}>
                        Organize tasks, track progress, and collaborate with your team — all in one beautiful dashboard.
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
                        <Button variant="contained" size="large" onClick={() => navigate("/signup")} startIcon={<TrendingUpIcon />}
                            sx={{ px: 4, py: 1.5, fontSize: "1rem", fontWeight: 700, borderRadius: 2, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", "&:hover": { background: "linear-gradient(135deg, #2563eb, #7c3aed)" } }}>
                            Get Started Free
                        </Button>
                        <Button variant="outlined" size="large" onClick={() => navigate("/login")}
                            sx={{ px: 4, py: 1.5, fontSize: "1rem", fontWeight: 700, borderRadius: 2 }}>
                            Sign In
                        </Button>
                    </Box>
                </Box>

                {/* CTA */}
                <Box textAlign="center" sx={{ mb: 10 }}>
                    <Paper elevation={0} sx={{ p: 6, borderRadius: 3, background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))", border: "1px solid rgba(59,130,246,0.2)" }}>
                        <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>Ready to get started?</Typography>
                        <Typography color="text.secondary" sx={{ mb: 3 }}>Join thousands of teams already using TaskOverflow.</Typography>
                        <Button variant="contained" size="large" onClick={() => navigate("/signup")}
                            sx={{ px: 5, py: 1.5, fontWeight: 700, borderRadius: 2, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
                            Create Free Account
                        </Button>
                    </Paper>
                </Box>

                {/* About Section */}
                <Box ref={aboutRef} id="about-section" sx={{ scrollMarginTop: "100px" }}>
                    <About />
                </Box>

                {/* Templates Section */}
                <Box ref={templatesRef} id="templates-section" sx={{ scrollMarginTop: "100px" }}>
                    <Templates />
                </Box>

                {/* Pricing Section */}
                <Box ref={pricingRef} id="pricing-section">
                    <Pricing />
                </Box>
            </Container>
        </Box>
    );
}
