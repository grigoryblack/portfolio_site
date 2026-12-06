import type { BranchedMenuProps } from './types';

export const PAD = 6;
export const MARK = 16;

export const DEFAULT_BRANCHED_MENU_PROPS: Required<
  Omit<BranchedMenuProps, 'onSelect' | 'onToggle' | 'defaultActive' | 'activeValue' | 'className'>
> = {
  items: [],
  defaultOpen: 0,
  color: '#f5f5f5',
  accentColor: '#f5f5f5',
  lineColor: '#3f3f46',
  width: 240,
  rowHeight: 36,
  indent: 40,
  trunk: 14,
  radius: 10,
  lineWidth: 1.5,
  fontSize: 14,
  drawDuration: 400,
  foldDuration: 300,
};

export const toSet = (open: number | number[]) =>
  new Set(Array.isArray(open) ? open : open >= 0 ? [open] : []);
