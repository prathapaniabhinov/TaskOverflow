import React from "react";
import { Box, Container, Typography, Paper, useTheme, Avatar, Chip } from "@mui/material";
import {
    School as SchoolIcon,
    SupervisorAccount as SupervisorAccountIcon,
    AutoGraph as AutoGraphIcon,
    Search as SearchIcon,
    NotificationsNone as NotificationsIcon,
    Menu as MenuIcon
} from "@mui/icons-material";

export default function About() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const features = [
        {
            title: "For Students",
            desc: "Create tasks, track progress, and manage deadlines easily.",
            icon: <SchoolIcon sx={{ fontSize: 32, color: "#3b82f6" }} />,
            bg: "rgba(59, 130, 246, 0.05)"
        },
        {
            title: "For Teachers",
            desc: "Search students, monitor task status, and review submissions.",
            icon: <SupervisorAccountIcon sx={{ fontSize: 32, color: "#8b5cf6" }} />,
            bg: "rgba(139, 92, 246, 0.05)"
        },
        {
            title: "Smart Dashboard",
            desc: "Visualize performance, pending tasks, and completion rates.",
            icon: <AutoGraphIcon sx={{ fontSize: 32, color: "#10b981" }} />,
            bg: "rgba(16, 185, 129, 0.05)"
        },
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 10 }}>
            <Box sx={{ display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: 8, alignItems: "flex-start" }}>

                {/* LEFT CONTENT */}
                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="h2"
                        fontWeight={800}
                        sx={{
                            mb: 3,
                            color: "text.primary",
                            fontSize: { xs: "2.5rem", md: "3.5rem" },
                            letterSpacing: "-0.02em"
                        }}
                    >
                        About TaskOverflow
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            mb: 8,
                            color: "text.secondary",
                            fontSize: "1.2rem",
                            lineHeight: 1.6,
                            maxWidth: 550
                        }}
                    >
                        TaskOverflow is a collaborative portal designed for students and teachers to manage academic tasks efficiently and transparently.
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {features.map((item, idx) => (
                            <Paper
                                key={idx}
                                elevation={0}
                                sx={{
                                    p: 3.5,
                                    borderRadius: "24px",
                                    border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#f1f5f9"}`,
                                    background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                                    display: "flex",
                                    gap: 3,
                                    alignItems: "center",
                                    boxShadow: isDark ? "none" : "0 4px 20px rgba(0,0,0,0.03)",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        transform: "translateY(-5px)",
                                        boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 10px 40px rgba(0,0,0,0.06)",
                                        borderColor: "#3b82f6"
                                    }
                                }}
                            >
                                <Box sx={{
                                    p: 2,
                                    borderRadius: "16px",
                                    bgcolor: item.bg,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {item.icon}
                                </Box>
                                <Box>
                                    <Typography variant="h5" fontWeight={700} sx={{ color: "text.primary", mb: 0.5 }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.4 }}>
                                        {item.desc}
                                    </Typography>
                                </Box>
                            </Paper>
                        ))}
                    </Box>
                </Box>

                {/* RIGHT MOCKUP (CSS Based) */}
                <Box sx={{ flex: 1.4, width: "100%", pt: { xs: 0, lg: 10 } }}>
                    <Paper
                        elevation={24}
                        sx={{
                            borderRadius: "32px",
                            overflow: "hidden",
                            border: `12px solid ${isDark ? "#1e293b" : "#fff"}`,
                            boxShadow: isDark ? "0 40px 100px rgba(0,0,0,0.6)" : "0 40px 100px rgba(0,0,0,0.12)",
                            background: "#f8fafc",
                            position: "relative"
                        }}
                    >
                        {/* Mockup Navbar */}
                        <Box sx={{ height: 60, bgcolor: "#fff", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", px: 3, gap: 2 }}>
                            <MenuIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                            <Typography variant="body2" fontWeight={700} sx={{ flex: 1, color: "#1e293b" }}>
                                Welcome back, Pratapani Abhinov! 👋
                            </Typography>
                            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                                {["Guide", "Pricing"].map(t => <Typography key={t} sx={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>{t}</Typography>)}
                                <NotificationsIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
                                <Avatar sx={{ width: 28, height: 28, bgcolor: "#3b82f6", fontSize: 10 }}>P</Avatar>
                            </Box>
                        </Box>

                        <Box sx={{ display: "flex", height: 500 }}>
                            {/* Mockup Sidebar */}
                            <Box sx={{ width: 140, bgcolor: "#fff", borderRight: "1px solid #f1f5f9", p: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
                                <Box sx={{ mb: 2, color: "#3b82f6", fontWeight: 900, fontSize: "0.8rem" }}>Easy Task</Box>
                                {["Dashboard", "Tasks", "Students", "Todo", "In Progress", "Completed"].map((text, i) => (
                                    <Box key={text} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: i === 0 ? "#3b82f6" : "#e2e8f0" }} />
                                        <Typography sx={{ fontSize: "0.65rem", color: i === 0 ? "#3b82f6" : "#94a3b8", fontWeight: 600 }}>{text}</Typography>
                                    </Box>
                                ))}
                            </Box>

                            {/* Mockup Content */}
                            <Box sx={{ flex: 1, p: 3, overflow: "hidden" }}>
                                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                                    <Typography sx={{ fontWeight: 800, color: "#1e293b", fontSize: "1.1rem" }}>Dashboard Overview</Typography>
                                    <Box sx={{ display: "flex", alignItems: "center", bgcolor: "#fff", px: 1.5, py: 0.5, borderRadius: "8px", border: "1px solid #f1f5f9" }}>
                                        <SearchIcon sx={{ fontSize: 16, color: "#94a3b8", mr: 1 }} />
                                        <Typography sx={{ fontSize: "0.7rem", color: "#94a3b8" }}>Search students...</Typography>
                                    </Box>
                                </Box>

                                {/* Stats Cards */}
                                <Box sx={{ display: "flex", gap: 1.5, mb: 4 }}>
                                    {[
                                        { label: "Total Tasks", val: "32", bg: "linear-gradient(135deg, #3b82f6, #60a5fa)" },
                                        { label: "Completed", val: "20", bg: "linear-gradient(135deg, #10b981, #34d399)" },
                                        { label: "In Progress", val: "7", bg: "linear-gradient(135deg, #f59e0b, #fbbf24)" },
                                        { label: "Pending", val: "5", bg: "linear-gradient(135deg, #ef4444, #f87171)" }
                                    ].map(s => (
                                        <Box key={s.label} sx={{ flex: 1, p: 2, borderRadius: "12px", background: s.bg, color: "#fff" }}>
                                            <Typography sx={{ fontSize: "0.6rem", opacity: 0.9, fontWeight: 600, mb: 0.5 }}>{s.label}</Typography>
                                            <Typography sx={{ fontSize: "1.2rem", fontWeight: 800 }}>{s.val}</Typography>
                                        </Box>
                                    ))}
                                </Box>

                                {/* Mock Table */}
                                <Box sx={{ bgcolor: "#fff", borderRadius: "12px", border: "1px solid #f1f5f9", p: 2 }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2, pb: 1, borderBottom: "1px solid #f1f5f9" }}>
                                        {["Student", "Task", "Status"].map(h => <Typography key={h} sx={{ fontSize: "0.6rem", color: "#94a3b8", fontWeight: 700, flex: 1 }}>{h}</Typography>)}
                                    </Box>
                                    {[
                                        { name: "Arun Mishra", task: "English Essay", status: "Pending", color: "#f59e0b" },
                                        { name: "Priya Singh", task: "Physics Assignment", status: "Review", color: "#3b82f6" },
                                        { name: "Rahul Verma", task: "Math Homework", status: "Graded", color: "#10b981" },
                                        { name: "Ananya Piliai", task: "History Project", status: "Completed", color: "#10b981" },
                                        { name: "Ishaan Sharma", task: "Science Experiment", status: "Completed", color: "#10b981" },
                                    ].map(row => (
                                        <Box key={row.name} sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
                                            <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 1 }}>
                                                <Avatar sx={{ width: 20, height: 20, fontSize: 8 }}>{row.name[0]}</Avatar>
                                                <Typography sx={{ fontSize: "0.65rem", fontWeight: 600, color: "#1e293b" }}>{row.name}</Typography>
                                            </Box>
                                            <Typography sx={{ flex: 1, fontSize: "0.65rem", color: "#64748b" }}>{row.task}</Typography>
                                            <Box sx={{ flex: 1 }}>
                                                <Chip label={row.status} size="small" sx={{ height: 16, fontSize: "0.55rem", bgcolor: `${row.color}15`, color: row.color, fontWeight: 700 }} />
                                            </Box>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    </Paper>
                </Box>
            </Box>
        </Container>
    );
}
