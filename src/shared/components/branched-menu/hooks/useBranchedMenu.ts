'use client';

import { useLayoutEffect, useRef, useState } from 'react';

import { FONT_SIZE, PAD, ROW_HEIGHT, toSet } from '../constants';
import type { BranchedMenuChild, BranchedMenuItem, BranchedMenuProps } from '../types';

import { hasValueDeep } from './helpers';

type Picked = Pick<BranchedMenuProps, 'items' | 'defaultOpen' | 'activeValue' | 'onSelect'>;

export function useBranchedMenu({ items = [], defaultOpen = 0, activeValue, onSelect }: Picked) {
  const [open, setOpen] = useState<Set<number>>(() => toSet(defaultOpen));
  // подразделы свёрнуты по умолчанию — раскрываются по клику
  const [closedSections, setClosedSections] = useState<Set<string>>(() => {
    const initial = new Set<string>();

    items.forEach((item, i) => {
      item.children?.forEach((entry, ei) => {
        if (!('value' in entry)) initial.add(`${i}/s${ei}`);
      });
    });

    return initial;
  });
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);
  const latest = useRef<{
    onSelect?: BranchedMenuProps['onSelect'];
  }>({});

  latest.current = { onSelect };

  const active = activeValue ?? '';
  const activeSection = items.findIndex((it) => hasValueDeep(it.children, active));
  const markerShown = activeSection >= 0 && open.has(activeSection);

  useLayoutEffect(() => {
    const place = (glide: boolean) => {
      const m = markerRef.current;
      const el = heads.current[activeSection];

      if (!m) return;

      const on = markerShown && el;

      if (!glide) m.style.transition = 'none';

      if (on) m.style.top = `${el.offsetTop + (el.offsetHeight - 16) / 2}px`;

      m.toggleAttribute('data-on', Boolean(on));

      if (!glide) {
        void m.offsetHeight;
        m.style.transition = '';
      }
    };

    place(true);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;

        return;
      }

      place(false);
    });

    if (navRef.current) ro.observe(navRef.current);

    return () => ro.disconnect();
  }, [activeSection, markerShown, items]);

  const select = (value: string, item: BranchedMenuChild | BranchedMenuItem) => {
    latest.current.onSelect?.(value, item);
  };

  const toggleSection = (key: string) => {
    setClosedSections((prev) => {
      const next = new Set(prev);

      if (next.has(key)) next.delete(key);
      else next.add(key);

      return next;
    });
  };

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      const isOpen = !next.has(i);

      if (isOpen) next.add(i);
      else next.delete(i);

      return next;
    });
  };

  const bodyHeight = (count: number) => PAD * 2 + count * ROW_HEIGHT;
  const rowY = (k: number) => PAD + k * ROW_HEIGHT + ROW_HEIGHT / 2;

  return { navRef, heads, markerRef, open, active, select, toggle, bodyHeight, rowY, closedSections, toggleSection };
}
