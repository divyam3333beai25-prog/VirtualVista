import { useState, useEffect } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (Browser Storage & JSON)
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks & useEffect)
// Purpose: A reusable custom hook that synchronizes component state with
// browser localStorage. Handles serialization (JSON.stringify) & parsing.
// ============================================================================

export function useLocalStorage(key, initialValue) {
  // Pass a function to useState so initial value is read only once on mount
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Return parsed JSON if exists, otherwise fallback to initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sync state changes back to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
