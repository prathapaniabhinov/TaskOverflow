import { createContext, useContext, useMemo, useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const ThemeContext = createContext();

export function useThemeMode() {
    return useContext(ThemeContext);
}

export default function ThemeContextProvider({ children }) {
    const [mode, setMode] = useState("light");

    const toggleMode = () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
    };

    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    ...(mode === "dark"
                        ? {
                            background: {
                                default: "#0f172a",
                                paper: "#1e293b",
                            },
                            text: {
                                primary: "#f1f5f9",
                                secondary: "#94a3b8",
                            },
                        }
                        : {}),
                },
            }),
        [mode]
    );

    return (
        <ThemeContext.Provider value={{ mode, toggleMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    );
}
