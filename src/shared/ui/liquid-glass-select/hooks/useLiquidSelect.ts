import { useEffect, useRef, useState } from 'react';

import type { LiquidSelectProps } from '../types';

export const useLiquidSelect = ({
  options,
  value,
  onChange,
}: Pick<LiquidSelectProps, 'options' | 'value' | 'onChange'>) => {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDownOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDownOutside);

    return () => document.removeEventListener('pointerdown', onPointerDownOutside);
  }, [open]);

  const toggle = () => {
    setHighlighted(options.findIndex((o) => o.value === value));
    setOpen((v) => !v);
  };

  const select = (next: string) => {
    if (next !== value) onChange(next);

    // даём капле начать перетекание к новой опции, затем закрываем панель
    setTimeout(() => setOpen(false), 380);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }

      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);

      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;

      setHighlighted((h) => (h + dir + options.length) % options.length);

      return;
    }

    if ((e.key === 'Enter' || e.key === ' ') && highlighted >= 0) {
      e.preventDefault();
      select(options[highlighted].value);
    }
  };

  return { open, highlighted, rootRef, toggle, select, onKeyDown, setHighlighted };
};
