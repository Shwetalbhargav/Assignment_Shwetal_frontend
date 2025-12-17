import { useEffect, useMemo, useState } from "react";

/**
 * Example: const isMobile = useMediaQuery("(max-width: 768px)");
 */
export function useMediaQuery(query: string) {
  const getInitial = () => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState<boolean>(getInitial);

  // memoize MediaQueryList per query
  const mql = useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return null;
    return window.matchMedia(query);
  }, [query]);

  useEffect(() => {
    if (!mql) return;

    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);

    // set immediately in case SSR/hydration mismatch
    setMatches(mql.matches);

    // modern + fallback
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    } else {
      // eslint-disable-next-line deprecation/deprecation
      mql.addListener(onChange);
      // eslint-disable-next-line deprecation/deprecation
      return () => mql.removeListener(onChange);
    }
  }, [mql]);

  return matches;
}
