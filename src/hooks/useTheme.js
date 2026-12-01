// import { useContext } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
import { useThemeStore } from "../Store/themeStore";

export const useTheme = () => {
    // const context = useContext(ThemeContext);
    // if (!context) {
    //     throw new Error("useTheme must be used within a ThemeProvider");
    // }
    // return context;
    const theme=useThemeStore((state)=>state.theme)
    const toggleTheme=useThemeStore((state)=>state.toggleTheme)
    return{theme,toggleTheme}
};