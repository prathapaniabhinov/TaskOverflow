import { NavLink, useNavigate } from "react-router-dom";
import { FaBell, FaUserCircle, FaPlus, FaBars, FaSignOutAlt } from "react-icons/fa";
import { IconButton, Tooltip } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeMode } from "../ThemeContext";
import "./navbar.css";

export default function Navbar({ toggleSidebar, user, onLogout }) {
  const { mode, toggleMode } = useThemeMode();
  const navigate = useNavigate();

  const handleAccountClick = () => {
    if (user) {
      onLogout();
    } else {
      navigate("/signup");
    }
  };

  return (
    <nav className="navbar" style={mode === "dark" ? { background: "#1e293b", borderBottomColor: "#334155" } : {}}>

      <div className="left-section">
        <FaBars
          className="menu-icon"
          onClick={toggleSidebar}
          style={mode === "dark" ? { color: "#f1f5f9" } : {}}
        />

        <NavLink to="/" className="logo-link">
          <img
            src="/images/logo.png"
            alt="Easy Task Logo"
            className="logo-img"
          />
        </NavLink>

        <div className="nav-links">
          <NavLink to="/features" className="link" style={mode === "dark" ? { color: "#cbd5e1" } : {}}>Features</NavLink>
          <NavLink to="/solutions" className="link" style={mode === "dark" ? { color: "#cbd5e1" } : {}}>Solutions</NavLink>
          <NavLink to="/guide" className="link" style={mode === "dark" ? { color: "#cbd5e1" } : {}}>Guide</NavLink>
          <NavLink to="/templates" className="link" style={mode === "dark" ? { color: "#cbd5e1" } : {}}>Templates</NavLink>
          <NavLink to="/pricing" className="link" style={mode === "dark" ? { color: "#cbd5e1" } : {}}>Pricing</NavLink>
        </div>
      </div>

      <div className="right-section">
        <button className="primary-btn">
          <FaPlus /> Create Task
        </button>

        {/* Dark Mode Toggle */}
        <Tooltip title={mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          <IconButton onClick={toggleMode} sx={{ color: mode === "dark" ? "#facc15" : "#172b4d" }}>
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>

        <FaBell className="nav-icon" style={mode === "dark" ? { color: "#f1f5f9" } : {}} />

        <Tooltip title={user ? "Logout" : "Create Account"}>
          {user ? (
            <FaSignOutAlt
              className="nav-icon"
              onClick={handleAccountClick}
              style={{ cursor: "pointer", ...(mode === "dark" ? { color: "#f87171" } : { color: "#ef4444" }) }}
            />
          ) : (
            <FaUserCircle
              className="nav-icon"
              onClick={handleAccountClick}
              style={{ cursor: "pointer", ...(mode === "dark" ? { color: "#f1f5f9" } : {}) }}
            />
          )}
        </Tooltip>
      </div>

    </nav>
  );
}
