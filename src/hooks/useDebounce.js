import { useState, useEffect } from 'react';

/**
 * useDebounce – Returns a debounced version of a value.
 * @param value The value to debounce.
 * @param delay Delay in milliseconds.
 * @returns The debounced value.
 */
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}
