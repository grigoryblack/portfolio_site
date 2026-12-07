'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * однократно помечает элемент попавшим во вьюпорт — замена motion whileInView.
 * threshold 0 + положительный rootMargin: срабатывает по первому пикселю верхней
 * кромки чуть до входа в вьюпорт — высокие группы на мобильных не ждут 55% видимости
 */
export function useInViewOnce() {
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
      { threshold: 0, rootMargin: '0px 0px 10% 0px' },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [inView]);

  return { ref, inView };
}
