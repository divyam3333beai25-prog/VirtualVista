import { useState, useEffect } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks, useEffect, Timers & Cleanup)
// Purpose: Delays updating value until user stops typing for a given delay.
// Optimizes performance during live search filtering.
// ============================================================================

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up a timer to update debouncedValue after the specified delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: cancels timer if value changes before delay finishes
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
