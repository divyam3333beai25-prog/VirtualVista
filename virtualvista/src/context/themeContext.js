// ============================================================================
// File: src/context/themeContext.js
// Description: React Context definition for UI Theme Mode (Light / Dark)
//
// Syllabus / Viva Topics:
// - React Context API (React.createContext)
// - Global Theme tokens and CSS variable switching
// - Decoupling Context Definition from Provider component
// ============================================================================

import { createContext } from "react";

// ThemeContext creates the context object consumed via useContext(ThemeContext).
// Default value is undefined before being populated by <ThemeProvider />.
export const ThemeContext = createContext();

