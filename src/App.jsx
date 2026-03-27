import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { Box, CircularProgress } from "@mui/material";

// Public pages (no sidebar)
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Protected page (sidebar via DashboardLayout)
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Guide from "./pages/Guide";
import Solutions from "./pages/Solutions";
import Templates from "./pages/Templates";
import SignIn from "./pages/SignIn";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import SplashScreen from "./components/SplashScreen";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Hide splash screen after 3 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        localStorage.setItem("authToken", u.uid);
      } else {
        localStorage.removeItem("authToken");
      }
      setLoading(false);
    });

    return () => {
      clearTimeout(timer);
      unsub();
    };
  }, []);

  if (showSplash || loading) {
    return <SplashScreen />;
  }

  return (
    <Routes>
      {/* PUBLIC ROUTES — no sidebar */}
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/signin" element={user ? <Navigate to="/dashboard" replace /> : <SignIn />} />
      <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <Signup />} />

      {/* PROTECTED ROUTES — DashboardLayout wraps all with sidebar */}
      {user ? (
        <Route element={<DashboardLayout user={user} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/tasks" element={<div style={{ padding: 32 }}>Tasks Page — Coming Soon</div>} />
          <Route path="/students" element={<div style={{ padding: 32 }}>Students Page — Coming Soon</div>} />
          <Route path="/todo" element={<div style={{ padding: 32 }}>Todo Page — Coming Soon</div>} />
          <Route path="/in-progress" element={<div style={{ padding: 32 }}>In Progress — Coming Soon</div>} />
          <Route path="/completed" element={<div style={{ padding: 32 }}>Completed — Coming Soon</div>} />
          <Route path="/calendar" element={<div style={{ padding: 32 }}>Calendar — Coming Soon</div>} />
          <Route path="/analytics" element={<div style={{ padding: 32 }}>Analytics — Coming Soon</div>} />
          <Route path="/reports" element={<div style={{ padding: 32 }}>Reports — Coming Soon</div>} />
          <Route path="/help" element={<div style={{ padding: 32 }}>Help — Coming Soon</div>} />
          <Route path="/settings" element={<div style={{ padding: 32 }}>Settings — Coming Soon</div>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
}

export default App;
