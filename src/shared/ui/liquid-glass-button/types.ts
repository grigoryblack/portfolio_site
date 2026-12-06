import type * as React from 'react';

import type { NimbusFx } from '@/shared/ui/liquid-glass-navbar';

export type LiquidButtonProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  /** the little scene the icon plays when tapped */
  fx?: NimbusFx;
  /** "light" water for bright backgrounds, "dark" for dark ones */
  tone?: 'light' | 'dark';
  /** soft synthesized "plip" on tap */
  sound?: boolean;
  /** renders an anchor instead of a button */
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  /** item height in px; padding scales with it */
  size?: number;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
};
