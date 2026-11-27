// ============================================================================
// File: src/context/ThemeContext.jsx
// Description: Global Theme Context Provider Component
//
// Syllabus / Viva Topics:
// - React Context API (<ThemeContext.Provider value={...}>)
// - Dynamic CSS Variables with document.documentElement.setAttribute('data-theme', theme)
// - Persistent user theme preference using localStorage
// - useState with lazy initializer callback
// - useEffect hook for applying side-effects to the DOM
// ============================================================================

import { useState, useEffect } from "react";
import { ThemeContext } from "./themeContext";

/**
 * ThemeProvider Component
 * Wraps around the app component tree to provide current theme ('light' or 'dark')
 * and the toggleTheme() function to all child components.
 *
 * @param {Object} props - React props
 * @param {React.ReactNode} props.children - Child components wrapped by this provider
 */
export function ThemeProvider({ children }) {
  // --------------------------------------------------------------------------
  // STATE: theme
  // Reads saved theme from localStorage on initial mount, defaulting to "light"
  // --------------------------------------------------------------------------
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("virtualvista-theme");
    return savedTheme || "light";
  });

  // --------------------------------------------------------------------------
  // EFFECT: DOM Attribute Update & localStorage Persistence
  // Whenever `theme` changes:
  // 1. Sets attribute `data-theme="dark"` (or "light") on <html> element
  //    so CSS rules like `[data-theme="dark"]` activate globally.
  // 2. Stores the updated preference in localStorage.
  // --------------------------------------------------------------------------
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("virtualvista-theme", theme);
  }, [theme]);

  // --------------------------------------------------------------------------
  // METHOD: toggleTheme()
  // Toggles the theme state between "light" and "dark" using functional updater
  // --------------------------------------------------------------------------
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Provide theme state and toggle function to all descendant components
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;

