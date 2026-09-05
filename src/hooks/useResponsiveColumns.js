import { useEffect, useState } from "react";

/**
 * Picks a value from a `{ minWidth: value }` map based on the viewport width.
 * Breakpoints are evaluated from widest to narrowest.
 */
export default function useResponsiveColumns(breakpoints) {
  const pick = () => {
    const width = typeof window === "undefined" ? 1200 : window.innerWidth;
    const entries = Object.entries(breakpoints)
      .map(([min, value]) => [Number(min), value])
      .sort((a, b) => b[0] - a[0]);
    const hit = entries.find(([min]) => width >= min);
    return hit ? hit[1] : entries[entries.length - 1][1];
  };

  const [value, setValue] = useState(pick);

  useEffect(() => {
    const onResize = () => setValue(pick());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return value;
}
