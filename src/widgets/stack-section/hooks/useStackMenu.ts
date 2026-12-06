'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import type { BranchedMenuItem } from '@/shared/components/branched-menu';

import { STACK_ICONS } from '../constants';
import type { StackGroup, StackTech } from '../types';

export function useStackMenu() {
  const t = useTranslations('stack');
  const groups = t.raw('groups') as StackGroup[];

  const flat = groups.flatMap((g) => g.items);
  const [activeValue, setActiveValue] = useState(flat[0]?.value ?? '');
  const activeTech: StackTech | undefined = flat.find((it) => it.value === activeValue);
  const activeGroupIndex = groups.findIndex((g) => g.items.some((it) => it.value === activeValue));

  const menuItems: BranchedMenuItem[] = groups.map((g) => ({
    label: g.label,
    children: g.items.map((it) => ({ value: it.value, label: it.label, icon: STACK_ICONS[it.value] })),
  }));

  return { t, groups, menuItems, activeTech, activeValue, activeGroupIndex, setActiveValue };
}
