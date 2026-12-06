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
  showIndex?: boolean;
  showMarker?: boolean;
  proximityRadius?: number;
  maxShift?: number;
  falloff?: Falloff;
  markerLength?: number;
  markerGap?: number;
  tickScale?: number;
  scaleTick?: boolean;
  itemGap?: number;
  fontSize?: number;
  smoothing?: number;
  defaultActive?: number | null;
  onItemClick?: (index: number, item: LineSidebarItem) => void;
  className?: string;
}
