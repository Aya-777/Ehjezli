import { useEffect, useState } from 'react';

/** Cycles an index through `count` items every `intervalMs`. */
export function useAutoRotate(count: number, intervalMs = 4000) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), intervalMs);
    return () => window.clearInterval(id);
  }, [count, intervalMs]);

  return [active, setActive] as const;
}
