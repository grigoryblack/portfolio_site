import type { HTMLAttributes } from 'react';

export type HeatwaveSource = 'bottom' | 'top' | 'left' | 'right' | 'center';

export interface HeatwaveProps extends HTMLAttributes<HTMLDivElement> {
  colors?: string[];
  backgroundColor?: string;
  source?: HeatwaveSource;
  tilt?: number;
  spacing?: number;
  spread?: number;
  stretch?: number;
  sharpness?: number;
  heat?: number;
  fill?: number;
  haze?: number;
  shimmer?: number;
  speed?: number;
  grain?: number;
  fade?: number;
  opacity?: number;
  intro?: boolean;
  mouseInteraction?: boolean;
  mouseStrength?: number;
  clickWave?: boolean;
  paused?: boolean;
  dpr?: number;
}

export interface HeatwaveSettings {
  colors: string[];
  backgroundColor: string;
  source: HeatwaveSource;
  tilt: number;
  spacing: number;
  spread: number;
  stretch: number;
  sharpness: number;
  heat: number;
  fill: number;
  haze: number;
  shimmer: number;
  speed: number;
  grain: number;
  fade: number;
  opacity: number;
  intro: boolean;
  mouseInteraction: boolean;
  mouseStrength: number;
  clickWave: boolean;
  paused: boolean;
  dpr?: number;
}

export type Pulse = { start: number; strength: number };
export type Program = { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> };
