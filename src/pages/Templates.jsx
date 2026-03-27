import React from "react";
import { Box, Container, Typography, Paper, Button, Grid, useTheme } from "@mui/material";
import {
  AssignmentOutlined as AssignmentIcon,
  EventAvailableOutlined as CalendarIcon,
  QueryStatsOutlined as TrackerIcon,
  FactCheckOutlined as ProjectIcon
} from "@mui/icons-material";

export default function Templates() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const templateData = [
    {
      title: "Assignment Template",
      desc: "Manage homework and deadlines easily.",
      icon: <AssignmentIcon sx={{ fontSize: 50, color: "#3b82f6" }} />,
      color: "#3b82f6"
    },
    {
      title: "Study Planner",
      desc: "Organize daily study sessions.",
      icon: <CalendarIcon sx={{ fontSize: 50, color: "#a855f7" }} />,
      color: "#a855f7"
    },
    {
      title: "Progress Tracker",
      desc: "Track student task completion.",
      icon: <TrackerIcon sx={{ fontSize: 50, color: "#10b981" }} />,
      color: "#10b981"
    },
    {
      title: "Project Submission",
      desc: "Submit and review academic projects.",
      icon: <ProjectIcon sx={{ fontSize: 50, color: "#f59e0b" }} />,
      color: "#f59e0b"
    }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 10 }}>
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="h2"
          fontWeight={800}
          sx={{
            color: "text.primary",
            mb: 2,
            fontSize: { xs: "2.5rem", md: "3.5rem" },
            letterSpacing: "-0.02em"
          }}
        >
          Templates
        </Typography>
        <Typography variant="h6" sx={{ color: "text.secondary", fontWeight: 500 }}>
          Simple ready-to-use academic templates
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {templateData.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Paper
              elevation={0}
              sx={{
                p: 5,
                height: "100%",
                borderRadius: "24px",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#f1f5f9"}`,
                background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxShadow: isDark ? "none" : "0 4px 20px rgba(0,0,0,0.02)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: isDark ? "0 20px 40px rgba(0,0,0,0.4)" : "0 20px 40px rgba(0,0,0,0.06)",
                  borderColor: item.color
                }
              }}
            >
              <Box sx={{
                mb: 4,
                p: 2,
                borderRadius: "20px",
                bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.01)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                {item.icon}
              </Box>

              <Typography variant="h5" fontWeight={700} sx={{ color: "text.primary", mb: 2 }}>
                {item.title}
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 5, minHeight: 48, lineHeight: 1.5 }}>
                {item.desc}
              </Typography>

              <Button
                variant="contained"
                fullWidth
                sx={{
                  borderRadius: "12px",
                  py: 1.5,
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1rem",
                  background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
                  boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                  mt: "auto",
                  "&:hover": {
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    transform: "scale(1.02)"
                  }
                }}
              >
                Use
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
