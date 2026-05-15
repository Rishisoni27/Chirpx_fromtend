import { useState, useCallback } from 'react';

/**
 * useToggle – a simple custom hook for boolean state management.
 *
 * @param {boolean} [initialValue=false] – The initial boolean value.
 * @returns {[boolean, (value?: boolean) => void, () => void]}
 *   An array containing the current value, a setter that accepts an optional
 *   boolean, and a toggle function that flips the value.
 */
export default function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  // Allows setting a specific value or toggling when called without args.
  const toggle = useCallback((val) => {
    if (typeof val === 'boolean') {
      setValue(val);
    } else {
      setValue((prev) => !prev);
    }
  }, []);

  return [value, setValue, toggle];
}
