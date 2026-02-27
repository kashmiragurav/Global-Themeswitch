import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();//allow comp to subscribe value and react to change

export const ThemeProvider = ({ children }) => {//provider-wraps app to provide theme to child
  
  const [theme, setTheme] = useState("light");

  useEffect(() => {//run when theme change
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
     <ThemeContext.Provider value={{ theme, toggleTheme }}> 
      {children}
    </ThemeContext.Provider>
  );
};