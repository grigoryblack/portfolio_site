export interface LineSidebarItem {
  label: string;
  /** дополнительная строка слева (даты) */
  meta?: string;
}

export type Falloff = 'linear' | 'smooth' | 'sharp';

export interface LineSidebarProps {
  items?: LineSidebarItem[];
  accentColor?: string;
  textColor?: string;
  markerColor?: string;
  proximityRadius?: number;
  maxShift?: number;
  falloff?: Falloff;
  markerLength?: number;
  itemGap?: number;
  fontSize?: number;
  onItemClick?: (index: number, item: LineSidebarItem) => void;
}
