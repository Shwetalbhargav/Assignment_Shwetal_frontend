import { useEffect, useState } from "react";

/**
 * Debounce any value (string, number, object reference, etc.)
 * Useful for search inputs + filters.
 */
export function useDebounce<T>(value: T, delayMs = 300) {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(t);
  }, [value, delayMs]);

  return debounced;
}
