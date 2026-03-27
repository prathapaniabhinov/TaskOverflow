import { Box, Paper, Typography, TextField, Button, InputAdornment, IconButton, Avatar, Divider, Stack } from "@mui/material";
import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import LoginIcon from "@mui/icons-material/Login";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { auth, googleProvider, microsoftProvider, appleProvider, signInWithPopup, signInWithEmailAndPassword } from "../firebase";

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.5 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.4 35.5 26.8 36 24 36c-5.2 0-9.6-3.1-11.3-7.5l-6.5 5C9.6 39.6 16.3 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.6l6.2 5.2C41.2 35.8 44 30.3 44 24c0-1.2-.1-2.4-.4-3.5z" />
    </svg>
);
const MicrosoftIcon = () => (
    <svg width="18" height="18" viewBox="0 0 21 21">
        <rect x="1" y="1" width="9" height="9" fill="#f25022" /><rect x="11" y="1" width="9" height="9" fill="#7fba00" />
        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" /><rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
);
const AppleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 814 1000" fill="currentColor">
        <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.3-164-39.3c-76 0-103.7 40.8-165.9 40.8s-105-37.4-148.2-99.5C173.5 752 136 626.5 136 508.2c0-198.7 131-304.1 259.4-304.1 69.1 0 126.4 45.4 168.9 45.4 40.9 0 106.7-48.9 185.8-48.9 29.9 0 109.7 4.8 166 51.4zm-54.7-198.8c27.8-35.8 46.8-85.7 46.8-135.7 0-6.6-.6-13.2-1.8-19.2-44.2 1.8-97.1 29.3-128.8 65.8-24.4 27.8-46.2 77.1-46.2 127.7 0 7.5 1.2 15 1.8 17.4 3 .6 7.8 1.2 12.6 1.2 39.3 0 89.5-26 115.6-57.2z" />
    </svg>
);

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const afterLogin = (firebaseUser) => {
        // Store a token flag in localStorage
        localStorage.setItem("authToken", firebaseUser.uid);
        navigate("/dashboard");
    };

    const handleLogin = async () => {
        if (!email || !password) { alert("Please fill all fields"); return; }
        setLoading(true);
        try {
            const cred = await signInWithEmailAndPassword(auth, email, password);
            afterLogin(cred.user);
        } catch (err) {
            console.error(err);
            alert("Invalid email or password");
        } finally { setLoading(false); }
    };

    const handleProviderSignIn = async (provider) => {
        try {
            const result = await signInWithPopup(auth, provider);
            afterLogin(result.user);
        } catch (err) {
            console.error(err);
            alert("Sign in failed: " + err.message);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%)", p: 2 }}>
            <Paper elevation={4} sx={{ maxWidth: 460, width: "100%", p: 4, borderRadius: 3 }}>
                <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
                    <Avatar sx={{ bgcolor: "#3b82f6", width: 64, height: 64, mb: 1.5 }}>
                        <LoginIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Typography variant="h5" fontWeight={800}>Welcome Back</Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>Sign in to access your dashboard</Typography>
                </Box>

                <TextField fullWidth label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
                    sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                    InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon color="action" /></InputAdornment> }} />

                <TextField fullWidth label="Password" type={showPassword ? "text" : "password"}
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                    InputProps={{
                        startAdornment: <InputAdornment position="start"><LockIcon color="action" /></InputAdornment>,
                        endAdornment: <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                            </IconButton>
                        </InputAdornment>
                    }} />

                <Button fullWidth variant="contained" onClick={handleLogin} disabled={loading}
                    sx={{ py: 1.3, fontWeight: 700, borderRadius: 2, mb: 2, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}>
                    {loading ? "SIGNING IN..." : "SIGN IN"}
                </Button>

                <Box display="flex" alignItems="center" mb={2}>
                    <Divider sx={{ flex: 1 }} />
                    <Typography variant="body2" color="text.secondary" mx={2} fontWeight={600}>Or continue with</Typography>
                    <Divider sx={{ flex: 1 }} />
                </Box>

                <Stack spacing={1.2} mb={2}>
                    <Button fullWidth variant="outlined" startIcon={<GoogleIcon />} onClick={() => handleProviderSignIn(googleProvider)} sx={{ borderRadius: 2, py: 1, textTransform: "none", fontWeight: 600 }}>Google</Button>
                    <Button fullWidth variant="outlined" startIcon={<MicrosoftIcon />} onClick={() => handleProviderSignIn(microsoftProvider)} sx={{ borderRadius: 2, py: 1, textTransform: "none", fontWeight: 600 }}>Microsoft</Button>
                    <Button fullWidth variant="outlined" startIcon={<AppleIcon />} onClick={() => handleProviderSignIn(appleProvider)} sx={{ borderRadius: 2, py: 1, textTransform: "none", fontWeight: 600 }}>Apple</Button>
                </Stack>

                <Typography variant="body2" textAlign="center" color="text.secondary">
                    Don't have an account?{" "}
                    <RouterLink to="/signup" style={{ color: "#3b82f6", fontWeight: 700, textDecoration: "none" }}>Create one here</RouterLink>
                </Typography>
            </Paper>
        </Box>
    );
}
