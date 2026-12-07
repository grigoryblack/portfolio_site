'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import type { BranchedMenuItem } from '@/shared/components/branched-menu';

import { STACK_ICONS } from '../constants';
import type { StackGroup, StackTech } from '../types';

export function useStackMenu() {
  const t = useTranslations('stack');
  const groups = t.raw('groups') as StackGroup[];

  const flat = groups.flatMap((g) => g.items.flatMap((it) => ('section' in it ? it.items : [it])));
  const [activeValue, setActiveValue] = useState(flat[0]?.value ?? '');
  const activeTech: StackTech | undefined = flat.find((it) => it.value === activeValue);
  const activeGroupIndex = groups.findIndex((g) =>
    g.items.some((it) =>
      'section' in it ? it.items.some((tech) => tech.value === activeValue) : it.value === activeValue,
    ),
  );

  const menuItems: BranchedMenuItem[] = groups.map((g) => ({
    label: g.label,
    children: g.items.map((it) =>
      'section' in it
        ? {
            label: it.section,
            children: it.items.map((tech) => ({ value: tech.value, label: tech.label, icon: STACK_ICONS[tech.value] })),
          }
        : { value: it.value, label: it.label, icon: STACK_ICONS[it.value] },
    ),
  }));

  return { t, groups, menuItems, activeTech, activeValue, activeGroupIndex, setActiveValue };
}
