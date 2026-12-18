/*
 * Custom hook that keeps a React state value synced with localStorage.
 */
import { useState, useEffect } from "react";

// CONCEPT: Custom Hook - combines useState and useEffect to persist state in localStorage
export function useLocalStorage(key, initialValue) {
  // CONCEPT: Lazy useState - reads localStorage only once on initial render
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // CONCEPT: useEffect - saves the updated value whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [key, value]);

  return [value, setValue];
}
