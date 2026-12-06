'use client';

import { createElement, useMemo } from 'react';
import { useTranslations } from 'next-intl';

import type { LiquidNavItem } from '@/shared/ui/liquid-glass-navbar';
import { NAV_ICON_SIZE, SECTION_CONFIGS } from '../constants';

export const useNavItems = (): LiquidNavItem[] => {
  const t = useTranslations('sections');

  return useMemo(
    () =>
      SECTION_CONFIGS.map(({ value, icon, fx }) => ({
        label: t(value),
        icon: createElement(icon, { size: NAV_ICON_SIZE, strokeWidth: 1.8 }),
        fx,
      })),
    [t],
  );
};
