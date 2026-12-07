'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { FALLOFF_CURVES } from '../constants';
import type { LineSidebarItem, LineSidebarProps } from '../types';

type Picked = Pick<LineSidebarProps, 'proximityRadius' | 'falloff' | 'onItemClick'>;

/** инерция подсветки (мс) и стартовый активный индекс зашиты — параметризация не использовалась */
const SMOOTHING = 100;

export function useLineSidebar({ proximityRadius = 100, falloff = 'smooth', onItemClick }: Picked) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const targetsRef = useRef<number[]>([]);
  const currentRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const activeRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  activeRef.current = activeIndex;

  const runFrame = useCallback((now: number) => {
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);

    lastRef.current = now;
    const tau = SMOOTHING / 1000;
    const k = 1 - Math.exp(-dt / tau);

    let moving = false;
    const items = itemRefs.current;

    for (let i = 0; i < items.length; i++) {
      const el = items[i];

      if (!el) continue;

      const target = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
      const cur = currentRef.current[i] || 0;
      const next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.0015;
      const value = settled ? target : next;

      currentRef.current[i] = value;
      el.style.setProperty('--effect', value.toFixed(4));

      if (!settled) moving = true;
    }

    rafRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);

    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLUListElement>) => {
      const list = listRef.current;

      if (!list) return;

      const rect = list.getBoundingClientRect();
      const pointerY = e.clientY - rect.top;
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.linear;
      const items = itemRefs.current;

      for (let i = 0; i < items.length; i++) {
        const el = items[i];

        if (!el) continue;

        const center = el.offsetTop + el.offsetHeight / 2;
        const distance = Math.abs(pointerY - center);

        targetsRef.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }

      startLoop();
    },
    [falloff, proximityRadius, startLoop],
  );

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleClick = useCallback(
    (index: number, item: LineSidebarItem) => {
      setActiveIndex(index);
      onItemClick?.(index, item);
    },
    [onItemClick],
  );

  useEffect(() => {
    startLoop();
  }, [activeIndex, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);

      rafRef.current = null;
    },
    [],
  );

  return { listRef, itemRefs, activeIndex, handlePointerMove, handlePointerLeave, handleClick };
}
