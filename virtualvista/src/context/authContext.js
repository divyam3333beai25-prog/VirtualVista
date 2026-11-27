// ============================================================================
// File: src/context/authContext.js
// Description: React Context definition for User Authentication State
//
// Syllabus / Viva Topics:
// - React Context API (React.createContext)
// - Decoupling Context Definition from Context Provider to prevent circular dependencies
// - Eliminating Prop Drilling for authentication credentials and session data
// ============================================================================

import { createContext } from "react";

// AuthContext creates the context object that components will consume via useContext(AuthContext).
// Default value is undefined before being populated by <AuthProvider />.
export const AuthContext = createContext();

