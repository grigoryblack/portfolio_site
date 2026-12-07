import type { BranchedMenuItem } from './types';

export const PAD = 6;
export const MARK = 16;

/** геометрия и тайминги меню — внутренние константы, параметризация не нужна */
export const ROW_HEIGHT = 36;
export const INDENT = 40;
export const DEPTH2_OFFSET = 20;
export const TRUNK = 14;
export const RADIUS = 10;
export const LINE_WIDTH = 1.5;
export const FONT_SIZE = 14;
export const DRAW_MS = 400;
export const FOLD_MS = 300;

export const DEFAULT_BRANCHED_MENU_PROPS = {
  items: [] as BranchedMenuItem[],
  defaultOpen: 0 as number | number[],
  color: '#f5f5f5',
  accentColor: '#f5f5f5',
  lineColor: '#3f3f46',
  width: 240,
};

export const toSet = (open: number | number[]) =>
  new Set(Array.isArray(open) ? open : open >= 0 ? [open] : []);
