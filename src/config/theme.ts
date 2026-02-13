import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#242EDB",
            light: "#4E56E3",
            dark: "#1A22A3",
            contrastText: "#FFFFFF",
        },
        secondary: {
            main: "#C9C9C9",
            dark: "#CACACA",
            contrastText: "#000000",
        },
        text: {
            secondary: "#C9C9C9",
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
                contained: {
                    "&:hover": {
                        backgroundColor: "#1A22A3",
                    },
                },
            },
            defaultProps: {
                disableElevation: true,
            },
        },
    },
});