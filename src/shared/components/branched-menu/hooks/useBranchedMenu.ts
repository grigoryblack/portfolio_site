'use client';

import { useLayoutEffect, useRef, useState } from 'react';

import { PAD, toSet } from '../constants';
import type { BranchedMenuChild, BranchedMenuItem, BranchedMenuProps } from '../types';

type Picked = Pick<
  BranchedMenuProps,
  | 'items'
  | 'defaultOpen'
  | 'defaultActive'
  | 'activeValue'
  | 'onSelect'
  | 'onToggle'
  | 'rowHeight'
  | 'fontSize'
>;

export function useBranchedMenu({
  items = [],
  defaultOpen = 0,
  defaultActive = '',
  activeValue,
  onSelect,
  onToggle,
  rowHeight = 36,
  fontSize = 14,
}: Picked) {
  const [open, setOpen] = useState<Set<number>>(() => toSet(defaultOpen));
  const [internalActive, setInternalActive] = useState(() => {
    if (defaultActive) return defaultActive;

    const first = items.find((it, i) => it.children && toSet(defaultOpen).has(i));

    return first?.children?.[0]?.value ?? '';
  });
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);
  const latest = useRef<{
    onSelect?: BranchedMenuProps['onSelect'];
    onToggle?: BranchedMenuProps['onToggle'];
  }>({});

  latest.current = { onSelect, onToggle };

  const active = activeValue !== undefined ? activeValue : internalActive;
  const activeSection = items.findIndex((it) => it.children?.some((kid) => kid.value === active));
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
  }, [activeSection, markerShown, items, fontSize, rowHeight]);

  const select = (value: string, item: BranchedMenuChild | BranchedMenuItem) => {
    setInternalActive(value);
    latest.current.onSelect?.(value, item);
  };

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      const isOpen = !next.has(i);

      if (isOpen) next.add(i);
      else next.delete(i);

      latest.current.onToggle?.(i, isOpen);

      return next;
    });
  };

  const bodyHeight = (count: number) => PAD * 2 + count * rowHeight;
  const rowY = (k: number) => PAD + k * rowHeight + rowHeight / 2;

  return { navRef, heads, markerRef, open, active, select, toggle, bodyHeight, rowY };
}
