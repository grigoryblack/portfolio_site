'use client';

import { useEffect, useRef, useState } from 'react';

/** однократно помечает элемент попавшим во вьюпорт (threshold) — замена motion whileInView */
export function useInViewOnce(threshold = 0.55) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || inView) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [inView, threshold]);

  return { ref, inView };
}
