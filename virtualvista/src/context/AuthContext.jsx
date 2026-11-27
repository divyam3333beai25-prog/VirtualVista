// ============================================================================
// File: src/context/AuthContext.jsx
// Description: Global Authentication Context Provider Component
//
// Syllabus / Viva Topics:
// - Context API (<AuthContext.Provider value={...}>)
// - useState with lazy initializer function (reading localStorage once on mount)
// - useEffect hook for side effects (syncing state changes to localStorage)
// - Eliminating Prop Drilling for authentication state across components
// - Handling JSON serialization (JSON.stringify) and parsing (JSON.parse)
// ============================================================================

import { useState, useEffect } from "react";
import { AuthContext } from "./authContext";

/**
 * AuthProvider Component
 * Wraps around the app component tree to provide user login status, user profile,
 * login method, and logout method to any descendant component via useAuth().
 *
 * @param {Object} props - React props
 * @param {React.ReactNode} props.children - Child components wrapped by this provider
 */
export function AuthProvider({ children }) {
  // --------------------------------------------------------------------------
  // STATE: user
  // Lazy initial state function: Reads saved user object from localStorage.
  // Using a callback inside useState(() => ...) ensures localStorage is only
  // read once during initial component mount rather than on every re-render.
  // --------------------------------------------------------------------------
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("virtualvista-user");
      // Check for invalid or empty string values
      if (!savedUser || savedUser === "undefined" || savedUser === "null") {
        return null;
      }
      // Parse JSON string into a JavaScript user object
      return JSON.parse(savedUser);
    } catch (e) {
      console.warn("Failed to parse user from localStorage:", e);
      return null;
    }
  });

  // --------------------------------------------------------------------------
  // EFFECT: Synchronize User State with Browser localStorage
  // Triggers whenever the `user` state changes.
  // If `user` is non-null, serialize and save to localStorage.
  // If `user` is null (logged out), remove the item from localStorage.
  // --------------------------------------------------------------------------
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("virtualvista-user", JSON.stringify(user));
      } else {
        localStorage.removeItem("virtualvista-user");
      }
    } catch (e) {
      console.warn("Failed to write user to localStorage:", e);
    }
  }, [user]);

  // --------------------------------------------------------------------------
  // METHOD: login(name, email)
  // Constructs a traveler profile object and updates the `user` state.
  // Returns true on success.
  // --------------------------------------------------------------------------
  const login = (name, email) => {
    const userData = {
      name: name || "Traveler",
      email: email || "traveler@virtualvista.com",
      avatar: "🧭",
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric"
      })
    };
    setUser(userData);
    return true;
  };

  // --------------------------------------------------------------------------
  // METHOD: logout()
  // Resets user state to null, which also triggers the useEffect to clear localStorage.
  // --------------------------------------------------------------------------
  const logout = () => {
    setUser(null);
  };

  // --------------------------------------------------------------------------
  // CONTEXT VALUE OBJECT
  // Exposes user data, boolean flag isAuthenticated, and action methods
  // --------------------------------------------------------------------------
  const value = {
    user,                           // Current logged-in user object or null
    isAuthenticated: !!user,        // Boolean flag (true if user is truthy)
    login,                          // Function to log in user
    logout                          // Function to log out user
  };

  // Render AuthContext.Provider and pass down value to all wrapped children
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;

