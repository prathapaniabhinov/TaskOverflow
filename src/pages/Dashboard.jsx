import {
  Box,
  Grid,
  Paper,
  Typography,
  LinearProgress,
  Card,
  CardContent,
  Chip,
  Container,
  useTheme,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  PendingActions as PendingIcon,
  AssignmentTurnedIn as TasksIcon,
} from "@mui/icons-material";

export default function Features() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const stats = [
    {
      id: 1,
      title: "Total Tasks",
      value: 24,
      icon: <TasksIcon sx={{ fontSize: 45, color: "#3b82f6" }} />,
      color: "#3b82f6",
      bgColor: "rgba(59, 130, 246, 0.08)",
      borderColor: "#3b82f6",
      percentage: 100,
      trend: "+12%",
    },
    {
      id: 2,
      title: "Completed",
      value: 18,
      icon: <CheckCircleIcon sx={{ fontSize: 45, color: "#10b981" }} />,
      color: "#10b981",
      bgColor: "rgba(16, 185, 129, 0.08)",
      borderColor: "#10b981",
      percentage: 75,
      trend: "+5%",
    },
    {
      id: 3,
      title: "In Progress",
      value: 4,
      icon: <ScheduleIcon sx={{ fontSize: 45, color: "#f59e0b" }} />,
      color: "#f59e0b",
      bgColor: "rgba(245, 158, 11, 0.08)",
      borderColor: "#f59e0b",
      percentage: 17,
      trend: "+2%",
    },
    {
      id: 4,
      title: "Pending",
      value: 2,
      icon: <PendingIcon sx={{ fontSize: 45, color: "#ef4444" }} />,
      color: "#ef4444",
      bgColor: "rgba(239, 68, 68, 0.08)",
      borderColor: "#ef4444",
      percentage: 8,
      trend: "-3%",
    },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "text.primary",
            mb: 1,
          }}
        >
          Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Track your tasks and productivity at a glance
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.id}>
            <Card
              sx={{
                height: "100%",
                background: stat.bgColor,
                border: `2px solid ${stat.borderColor}`,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: `0 20px 40px ${stat.color}22`,
                  borderColor: stat.color,
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {/* Top Section: Title + Icon */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 3,
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{
                        color: stat.color,
                        mb: 1,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        fontSize: "0.75rem",
                      }}
                    >
                      {stat.title}
                    </Typography>
                    <Typography
                      variant="h4"
                      fontWeight={700}
                      sx={{
                        color: stat.color,
                      }}
                    >
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      p: 1.5,
                      bgcolor: `${stat.color}15`,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {stat.icon}
                  </Box>
                </Box>

                {/* Progress Bar Section */}
                <Box sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Typography variant="caption" color="textSecondary">
                      Progress
                    </Typography>
                    <Chip
                      label={`${stat.percentage}%`}
                      size="small"
                      sx={{
                        bgcolor: `${stat.color}20`,
                        color: stat.color,
                        fontWeight: 600,
                        height: 24,
                      }}
                    />
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={stat.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: "rgba(0, 0, 0, 0.06)",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 4,
                        background: `linear-gradient(90deg, ${stat.color}, ${stat.color}dd)`,
                      },
                    }}
                  />
                </Box>

                {/* Trend */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 2,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: stat.trend.startsWith("+") ? "#10b981" : "#ef4444",
                      fontWeight: 600,
                    }}
                  >
                    {stat.trend}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    from last week
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Stats Section */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
          Quick Insights
        </Typography>
        <Grid container spacing={3}>
          {/* Completion Rate */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: "rgba(59, 130, 246, 0.08)",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.15)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    Completion Rate
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#3b82f6">
                    75%
                  </Typography>
                </Box>
                <Chip
                  label="↑ 5% from last week"
                  color="success"
                  variant="outlined"
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              </Box>
              <LinearProgress
                variant="determinate"
                value={75}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: "rgba(59, 130, 246, 0.2)",
                  "& .MuiLinearProgress-bar": {
                    background: "linear-gradient(90deg, #3b82f6, #2563eb)",
                    borderRadius: 3,
                  },
                }}
              />
            </Paper>
          </Grid>

          {/* Tasks Per Day */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: "rgba(249, 115, 22, 0.08)",
                border: "1px solid rgba(249, 115, 22, 0.2)",
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 24px rgba(249, 115, 22, 0.15)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    Avg. Tasks/Day
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#f59e0b">
                    3.4
                  </Typography>
                </Box>
                <Chip
                  label="On track"
                  color="primary"
                  variant="outlined"
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              </Box>
              <LinearProgress
                variant="determinate"
                value={68}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: "rgba(249, 115, 22, 0.2)",
                  "& .MuiLinearProgress-bar": {
                    background: "linear-gradient(90deg, #f59e0b, #d97706)",
                    borderRadius: 3,
                  },
                }}
              />
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Recent Activity */}
      <Box>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
          Task Summary
        </Typography>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid rgba(0, 0, 0, 0.08)",
            borderRadius: 2,
            bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#fff",
          }}
        >
          <Grid container spacing={2}>
            {[
              { label: "Tasks Created Today", value: "4", color: "#3b82f6" },
              { label: "Tasks Completed Today", value: "3", color: "#10b981" },
              { label: "Overdue Tasks", value: "1", color: "#ef4444" },
              { label: "Due This Week", value: "8", color: "#f59e0b" },
            ].map((item, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0, 0, 0, 0.02)",
                    borderRadius: 1.5,
                  }}
                >
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    {item.label}
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{ color: item.color }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>
    </Container >
  );
}
