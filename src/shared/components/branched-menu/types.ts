import type { LucideIcon } from 'lucide-react';

export interface BranchedMenuChild {
  value: string;
  label: string;
  icon?: LucideIcon;
}

/** подраздел внутри группы: заголовок с листовыми пунктами, без своего значения */
export interface BranchedMenuSubsection {
  label: string;
  children: BranchedMenuChild[];
}

export type BranchedMenuEntry = BranchedMenuChild | BranchedMenuSubsection;

export interface BranchedMenuItem {
  label: string;
  value?: string;
  children?: BranchedMenuEntry[];
}

/** плоская строка тела группы: заголовок подраздела или лист глубины 1-2 */
export type BranchedMenuRow =
  | { kind: 'section'; key: string; label: string }
  | { kind: 'leaf'; key: string; child: BranchedMenuChild; depth: 1 | 2; sectionKey?: string };

export interface BranchedMenuProps {
  items?: BranchedMenuItem[];
  defaultOpen?: number | number[];
  /** controlled режим: внешнее активное значение */
  activeValue?: string;
  onSelect?: (value: string, item: BranchedMenuChild | BranchedMenuItem) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
}
