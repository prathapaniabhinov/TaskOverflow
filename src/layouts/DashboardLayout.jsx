import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { Box, Typography, Tooltip, IconButton, Avatar, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button as MuiButton } from "@mui/material";
import { Button } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import GroupIcon from "@mui/icons-material/Group";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AddIcon from "@mui/icons-material/Add";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useThemeMode } from "../ThemeContext";

const mainNav = [
    { label: "Dashboard", icon: <DashboardIcon fontSize="small" />, to: "/dashboard" },
    { label: "Tasks", icon: <AssignmentIcon fontSize="small" />, to: "/tasks" },
    { label: "Students", icon: <GroupIcon fontSize="small" />, to: "/students" },
];

const statusNav = [
    { label: "Todo", icon: <AccessTimeIcon fontSize="small" />, to: "/todo" },
    { label: "In Progress", icon: <SyncAltIcon fontSize="small" />, to: "/in-progress" },
    { label: "Completed", icon: <CheckCircleIcon fontSize="small" />, to: "/completed" },
];

const toolsNav = [
    { label: "Calendar", icon: <CalendarMonthIcon fontSize="small" />, to: "/calendar" },
    { label: "Analytics", icon: <InsertChartOutlinedIcon fontSize="small" />, to: "/analytics" },
    { label: "Reports", icon: <BarChartIcon fontSize="small" />, to: "/reports" },
];

const resourcesNav = [
    { label: "Guide", icon: <MenuBookIcon fontSize="small" />, to: "/guide" },
    { label: "Pricing", icon: <LocalOfferIcon fontSize="small" />, to: "/pricing" },
];

function SectionLabel({ children, open }) {
    if (!open) return <Box sx={{ my: 1.5, borderTop: "1px solid #e2e8f0" }} />;
    return (
        <Typography
            variant="overline"
            sx={{
                px: 2.5, pt: 2, pb: 0.5, display: "block",
                color: "#94a3b8", fontSize: "0.63rem", letterSpacing: "0.1em", fontWeight: 700,
            }}
        >
            {children}
        </Typography>
    );
}

function NavItem({ item, open }) {
    const location = useLocation();
    const isActive = location.pathname === item.to;

    return (
        <Tooltip title={!open ? item.label : ""} placement="right">
            <Link to={item.to} style={{ textDecoration: "none" }}>
                <Box
                    sx={{
                        display: "flex", alignItems: "center",
                        gap: open ? 1.5 : 0, justifyContent: open ? "flex-start" : "center",
                        px: open ? 2.5 : 0, py: 1, mx: 1, borderRadius: "10px",
                        color: isActive ? "#3b82f6" : "#64748b",
                        fontWeight: isActive ? 700 : 500,
                        backgroundColor: isActive ? "rgba(59, 130, 246, 0.1)" : "transparent",
                        borderLeft: isActive ? "3px solid #3b82f6" : "3px solid transparent",
                        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": { backgroundColor: "rgba(59, 130, 246, 0.08)", color: "#3b82f6", transform: "translateX(4px)" },
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", color: "inherit", fontSize: 20 }}>
                        {item.icon}
                    </Box>
                    {open && (
                        <Typography variant="body2" fontWeight="inherit" sx={{ whiteSpace: "nowrap" }}>
                            {item.label}
                        </Typography>
                    )}
                </Box>
            </Link>
        </Tooltip>
    );
}

export default function DashboardLayout({ user }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [taskModalOpen, setTaskModalOpen] = useState(false);
    const { mode, toggleMode } = useThemeMode();
    const navigate = useNavigate();

    const handleOpenTaskModal = () => setTaskModalOpen(true);
    const handleCloseTaskModal = () => setTaskModalOpen(false);

    const handleLogout = async () => {
        await signOut(auth);
        localStorage.removeItem("authToken");
        navigate("/login");
    };

    const isDark = mode === "dark";
    const sidebarBg = isDark ? "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)" : "#f8fafc";
    const headerBg = isDark ? "#1e293b" : "#ffffff";
    const borderColor = isDark ? "#334155" : "#e2e8f0";
    const textColor = isDark ? "#f1f5f9" : "#1e293b";

    return (
        <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
            {/* SIDEBAR */}
            <Box
                sx={{
                    width: sidebarOpen ? 230 : 64,
                    flexShrink: 0,
                    background: sidebarBg,
                    borderRight: `1px solid ${borderColor}`,
                    display: "flex", flexDirection: "column",
                    overflow: "hidden",
                    transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
            >
                {/* Sidebar Logo */}
                <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${borderColor}`, display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "flex-start" : "center", minHeight: 64 }}>
                    {sidebarOpen ? (
                        <Typography variant="subtitle1" fontWeight={600} sx={{ color: textColor, whiteSpace: "nowrap" }}>
                            TaskOverflow
                        </Typography>
                    ) : (
                        <Typography variant="subtitle1" fontWeight={600} sx={{ color: textColor }}>T</Typography>
                    )}
                </Box>

                {/* Nav */}
                <Box sx={{ flex: 1, overflowY: "auto", py: 1 }}>
                    <SectionLabel open={sidebarOpen}>Main</SectionLabel>
                    {mainNav.map((item) => <NavItem key={item.to} item={item} open={sidebarOpen} />)}

                    <SectionLabel open={sidebarOpen}>Task Status</SectionLabel>
                    {statusNav.map((item) => <NavItem key={item.to} item={item} open={sidebarOpen} />)}

                    <SectionLabel open={sidebarOpen}>Tools</SectionLabel>
                    {toolsNav.map((item) => <NavItem key={item.to} item={item} open={sidebarOpen} />)}

                    <SectionLabel open={sidebarOpen}>Resources</SectionLabel>
                    {resourcesNav.map((item) => <NavItem key={item.to} item={item} open={sidebarOpen} />)}
                </Box>

                {/* Bottom */}
                <Box sx={{ borderTop: `1px solid ${borderColor}`, py: 1 }}>
                    <NavItem item={{ label: "Help", icon: <HelpOutlineIcon fontSize="small" />, to: "/help" }} open={sidebarOpen} />
                    <NavItem item={{ label: "Settings", icon: <SettingsIcon fontSize="small" />, to: "/settings" }} open={sidebarOpen} />
                    <Tooltip title={!sidebarOpen ? "Logout" : ""} placement="right">
                        <Box
                            onClick={handleLogout}
                            sx={{
                                display: "flex", alignItems: "center",
                                gap: sidebarOpen ? 1.5 : 0, justifyContent: sidebarOpen ? "flex-start" : "center",
                                px: sidebarOpen ? 2.5 : 0, py: 1, mx: 1, borderRadius: "10px",
                                color: "#ef4444", fontWeight: 500, cursor: "pointer",
                                transition: "all 0.2s", "&:hover": { backgroundColor: "rgba(239,68,68,0.08)" },
                            }}
                        >
                            <LogoutIcon fontSize="small" />
                            {sidebarOpen && <Typography variant="body2" fontWeight="inherit">Logout</Typography>}
                        </Box>
                    </Tooltip>
                </Box>
            </Box>

            {/* MAIN CONTENT */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
                {/* TOP BAR */}
                <Box
                    sx={{
                        px: 3, height: 80, display: "flex", alignItems: "center", gap: 2, flexShrink: 0,
                        background: headerBg, borderBottom: `1px solid ${borderColor}`,
                    }}
                >
                    <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} size="small">
                        <MenuIcon sx={{ color: textColor }} />
                    </IconButton>

                    {/* Logo */}
                    <img
                        src="/images/logo.png"
                        alt="Logo"
                        style={{ height: 95, width: "auto", objectFit: "contain" }}
                    />

                    <Typography variant="h6" fontWeight={700} sx={{ flex: 1, color: textColor }}>
                        Welcome back{user?.displayName ? `, ${user.displayName}` : ""}! 👋
                    </Typography>

                    {/* Top nav links */}
                    <Box sx={{ display: "flex", gap: 0.5 }}>
                        {[{ label: "Guide", to: "/guide" }, { label: "Pricing", to: "/pricing" }].map(({ label, to }) => (
                            <Link key={to} to={to} style={{ textDecoration: "none" }}>
                                <Box sx={{
                                    px: 2, py: 0.8, borderRadius: "8px", fontSize: "0.875rem", fontWeight: 400,
                                    color: textColor, transition: "all 0.2s",
                                    "&:hover": { backgroundColor: "rgba(59,130,246,0.08)", color: "#3b82f6" },
                                }}>
                                    {label}
                                </Box>
                            </Link>
                        ))}
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<AddIcon sx={{ color: "#3b82f6" }} />}
                        size="small"
                        onClick={handleOpenTaskModal}
                        sx={{
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                            px: 2,
                            mr: 2,
                            borderColor: borderColor,
                            color: textColor,
                            "&:hover": { borderColor: "#3b82f6", color: "#3b82f6", backgroundColor: "rgba(59, 130, 246, 0.05)" }
                        }}
                    >
                        Create Task
                    </Button>
                    <IconButton size="small">
                        <NotificationsNoneIcon sx={{ color: "#64748b" }} />
                    </IconButton>
                    <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                        <IconButton onClick={toggleMode} size="small">
                            {isDark ? <LightModeIcon sx={{ color: "#facc15" }} /> : <DarkModeIcon sx={{ color: "#64748b" }} />}
                        </IconButton>
                    </Tooltip>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: "#3b82f6", fontSize: 14 }}>
                        {user?.email?.[0]?.toUpperCase() || "U"}
                    </Avatar>
                </Box>

                {/* PAGE CONTENT */}
                <Box
                    sx={{
                        flex: 1, overflowY: "auto", p: 3,
                        background: isDark ? "linear-gradient(135deg, #0f172a, #1e293b)" : "linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%)",
                    }}
                >
                    <Outlet />
                </Box>
            </Box>

            {/* CREATE TASK MODAL */}
            <Dialog
                open={taskModalOpen}
                onClose={handleCloseTaskModal}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    sx: { borderRadius: "16px", p: 1 }
                }}
            >
                <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>✨ Create New Task</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Fill in the details below to add a new task to your workspace.
                    </Typography>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Task Title"
                        type="text"
                        fullWidth
                        variant="outlined"
                        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                    />
                    <TextField
                        margin="dense"
                        label="Description"
                        type="text"
                        fullWidth
                        multiline
                        rows={3}
                        variant="outlined"
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                    />
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button onClick={handleCloseTaskModal} sx={{ color: "#64748b", fontWeight: 600 }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleCloseTaskModal}
                        variant="contained"
                        sx={{
                            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                            borderRadius: "10px",
                            fontWeight: 700,
                            px: 3
                        }}
                    >
                        Create Task
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
