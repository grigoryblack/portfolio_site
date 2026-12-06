import type * as React from 'react';

import type { LiquidNavItem } from '@/shared/ui/liquid-glass-navbar';

export type LiquidSelectOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
};

export type LiquidSelectProps = {
  options: LiquidSelectOption[];
  value: string;
  onChange: (value: string) => void;
  /** "light" water for bright backgrounds, "dark" for dark ones */
  tone?: 'light' | 'dark';
  /** item height of the trigger in px */
  size?: number;
  ariaLabel?: string;
  className?: string;
};

export type { LiquidNavItem };
