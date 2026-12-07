import type { LucideIcon } from 'lucide-react';

export interface BranchedMenuChild {
  value: string;
  label: string;
  icon?: LucideIcon;
}

export interface BranchedMenuItem {
  label: string;
  value?: string;
  children?: BranchedMenuChild[];
}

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
