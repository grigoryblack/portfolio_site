import type * as React from 'react';

export type NimbusFx = 'plane' | 'drop' | 'spin' | 'glow' | 'wave' | 'pop' | 'none';

export type LiquidNavItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  /** the little scene the icon plays when tapped */
  fx?: NimbusFx;
};

export type LiquidNavbarProps = {
  items?: LiquidNavItem[];
  defaultActive?: number;
  active?: number;
  onChange?: (index: number, item: LiquidNavItem) => void;
  /** "light" water for bright backgrounds, "dark" for dark ones */
  tone?: 'light' | 'dark';
  /** icons only */
  compact?: boolean;
  /** soft synthesized "plip" on tap (no audio files) */
  sound?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export type { Body, Rip, Sat } from '@/shared/ui/liquid-water/types';

import type { Body, Rip, Sat } from '@/shared/ui/liquid-water/types';

export type WaterState = {
  a: Body;
  b: Body;
  sy: { s: number; v: number };
  lead: 0 | 1;
  lagFrom: number;
  sats: Sat[];
  rips: Rip[];
  t: { x: number; cy: number; q: number; r: number };
  q: number;
  mouse: { x: number; y: number; s: number; on: boolean };
  moving: boolean;
  split: boolean;
  ready: boolean;
  w: number;
  h: number;
  visible: boolean;
  reduce: boolean;
  raf: number;
  last: number;
  time: number;
  glc: null | {
    gl: WebGLRenderingContext;
    u: Record<string, WebGLUniformLocation | null>;
  };
};
