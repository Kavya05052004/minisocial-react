/*
 * Custom hook that waits until the user stops typing before updating the value.
 */
import { useState, useEffect } from "react";

// CONCEPT: Custom Hook + useEffect cleanup - cancels old timers while typing
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // CONCEPT: Cleanup function - clears the timer before running the next effect
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
