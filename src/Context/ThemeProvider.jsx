import { useEffect, useState } from "react";
import { getinitialTheme } from "../utils/getinitialTheme";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = ({ children }) => {
  const [theme, settheme] = useState(getinitialTheme);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);


  const toggleTheme = () =>
    settheme((prev) => (prev === "dark" ? "light" : "dark"));


  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
