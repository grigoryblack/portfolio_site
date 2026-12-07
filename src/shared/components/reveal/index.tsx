'use client';

import type { ReactNode } from 'react';

import { useInViewOnce } from './hooks/useInViewOnce';

import './reveal.css';

/** контейнер каскадного появления при скролле во вьюпорт */
export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInViewOnce();

  return (
    <div ref={ref} data-reveal-group='' data-inview={inView || undefined} className={className}>
      {children}
    </div>
  );
}

/** элемент каскада — текст появляется снизу с лёгким блюром */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-reveal-item='' className={className}>
      {children}
    </div>
  );
}
