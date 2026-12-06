'use client';

import { useEffect, useState } from 'react';

import { SECTION_CONFIGS } from '../constants';

/** scrollspy: индекс секции, которая сейчас занимает вьюпорт */
export function useActiveSection(): number {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = SECTION_CONFIGS.map(({ value }) => document.getElementById(value)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (!sections.length) return undefined;

    let raf = 0;

    const update = () => {
      raf = 0;

      const probe = window.scrollY + window.innerHeight * 0.35;
      let index = 0;

      sections.forEach((el, i) => {
        const top = el.getBoundingClientRect().top + window.scrollY;

        if (top <= probe) index = i;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        index = sections.length - 1;
      }

      setActive(index);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return active;
}
