import type { LiquidNavItem } from '@/shared/ui/liquid-glass-navbar';

export const DEFAULT_BUTTON_PROPS = {
  sound: false,
  fx: 'pop',
} as const;

export const buildButtonItems = (label: string, fx: LiquidNavItem['fx']): LiquidNavItem[] => [{ label, fx }];
