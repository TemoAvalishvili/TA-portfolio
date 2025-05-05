import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeState, setThemeState] = useState(() => {
    const savedTheme = localStorage.getItem("themeState");
    return savedTheme ? JSON.parse(savedTheme) : { primary: "color-1", background: "bg-1" };
  });

  const themeHandler = (className) => {
    if (className.startsWith("color")) {
      setThemeState((prev) => ({ ...prev, primary: className }));
    } else if (className.startsWith("bg")) {
      setThemeState((prev) => ({ ...prev, background: className }));
    }
  };

  useEffect(() => {
    localStorage.setItem("themeState", JSON.stringify(themeState));
  }, [themeState]);

  return (
    <ThemeContext.Provider value={{ themeState, themeHandler }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => useContext(ThemeContext);
