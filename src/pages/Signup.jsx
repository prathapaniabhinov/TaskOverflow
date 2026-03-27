import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    InputAdornment,
    IconButton,
    Divider,
    Link,
    Avatar,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import {
    auth,
    googleProvider,
    microsoftProvider,
    appleProvider,
    signInWithPopup,
    createUserWithEmailAndPassword,
} from "../firebase";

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
        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
        <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
        <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
);

const AppleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 814 1000" fill="currentColor">
        <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.3-164-39.3c-76 0-103.7 40.8-165.9 40.8s-105-37.4-148.2-99.5C173.5 752 136 626.5 136 508.2c0-198.7 131-304.1 259.4-304.1 69.1 0 126.4 45.4 168.9 45.4 40.9 0 106.7-48.9 185.8-48.9 29.9 0 109.7 4.8 166 51.4zm-54.7-198.8c27.8-35.8 46.8-85.7 46.8-135.7 0-6.6-.6-13.2-1.8-19.2-44.2 1.8-97.1 29.3-128.8 65.8-24.4 27.8-46.2 77.1-46.2 127.7 0 7.5 1.2 15 1.8 17.4 3 .6 7.8 1.2 12.6 1.2 39.3 0 89.5-26 115.6-57.2z" />
    </svg>
);

export default function Signup() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const navigate = useNavigate();

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            borderRadius: 2,
        },
    };

    const socialBtnSx = {
        borderRadius: 2,
        py: 1.1,
        textTransform: "uppercase",
        letterSpacing: 1.5,
        fontSize: "0.78rem",
        fontWeight: 600,
    };

    const handleEmailSignup = async () => {
        if (!email || !password || !confirm) {
            alert("Please fill all fields");
            return;
        }
        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            localStorage.setItem("authToken", cred.user.uid);
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            alert("Signup failed: " + err.message);
        }
    };

    const handleProviderSignIn = async (provider) => {
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            localStorage.setItem("authToken", user.uid);
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            alert("Social signup failed: " + err.message);
        }
    };

    return (
        <Box sx={{ padding: 4 }}>
            <Paper
                elevation={4}
                sx={{
                    maxWidth: 480,
                    margin: "auto",
                    padding: 4,
                    borderRadius: 3,
                }}
            >
                {/* Avatar */}
                <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
                    <Avatar sx={{ bgcolor: "#3a7bd5", width: 64, height: 64, mb: 1.5 }}>
                        <PersonAddIcon sx={{ fontSize: 32 }} />
                    </Avatar>

                    <Typography variant="h5" fontWeight={700} mt={1}>
                        Create Account
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.5} textAlign="center">
                        Join us and start managing your tasks efficiently
                    </Typography>
                </Box>

                {/* Email */}
                <TextField
                    fullWidth
                    label="Email Address"
                    variant="outlined"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ ...inputSx, mb: 2 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <EmailIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Password */}
                <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    variant="outlined"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ ...inputSx, mb: 2 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <LockIcon color="action" />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                    {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Confirm Password */}
                <TextField
                    fullWidth
                    label="Confirm Password"
                    type={showConfirm ? "text" : "password"}
                    variant="outlined"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    sx={{ ...inputSx, mb: 2 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <LockIcon color="action" />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={() => setShowConfirm(!showConfirm)} edge="end">
                                    {showConfirm ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Terms */}
                <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mb={2}>
                    By signing up, I accept the Easy Task{" "}
                    <Link href="#" underline="hover">Terms of Service</Link>{" "}
                    and acknowledge the{" "}
                    <Link href="#" underline="hover">Privacy Policy</Link>.
                </Typography>

                {/* Sign Up Button */}
                <Button
                    fullWidth
                    variant="contained"
                    startIcon={<PersonAddAlt1Icon />}
                    onClick={handleEmailSignup}
                    sx={{
                        py: 1.3,
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        borderRadius: 2,
                        fontSize: "0.9rem",
                        mb: 2,
                    }}
                >
                    SIGN UP NOW
                </Button>

                {/* Divider */}
                <Box display="flex" alignItems="center" mb={2}>
                    <Divider sx={{ flex: 1 }} />
                    <Typography variant="body2" color="text.secondary" mx={2} fontWeight={600}>
                        Or continue with
                    </Typography>
                    <Divider sx={{ flex: 1 }} />
                </Box>

                {/* Social Buttons */}
                <Stack spacing={1.2} mb={2}>
                    <Button
                        fullWidth
                        variant="outlined"
                        sx={socialBtnSx}
                        startIcon={<GoogleIcon />}
                        onClick={() => handleProviderSignIn(googleProvider)}
                    >
                        Google
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        sx={socialBtnSx}
                        startIcon={<MicrosoftIcon />}
                        onClick={() => handleProviderSignIn(microsoftProvider)}
                    >
                        Microsoft
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        sx={socialBtnSx}
                        startIcon={<AppleIcon />}
                        onClick={() => handleProviderSignIn(appleProvider)}
                    >
                        Apple
                    </Button>
                </Stack>

                {/* Sign In Link */}
                <Typography variant="body2" textAlign="center" color="text.secondary">
                    Already have an account?{" "}
                    <Link href="/login" underline="hover" fontWeight={600}>
                        Sign in here
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}
