import { createContext, useContext } from "react";

const ThemeContext = createContext(null);

export const ThemeProvider = ThemeContext.Provider;

export default function useTheme() {
    return useContext(ThemeContext);
}