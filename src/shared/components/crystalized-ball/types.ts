import type { CSSProperties } from 'react';

export type Preset = 'plasma' | 'aurora' | 'nebula' | 'ember' | 'frost' | 'solar' | 'eclipse' | 'abyss';
export type Motion = 'rise' | 'fall' | 'drift' | 'orbit';
export type ParticleShape = 'square' | 'round';
export type Theme = 'dark' | 'light';
export type Rgb = [number, number, number];

export interface PresetValues {
  color: string;
  strands: number;
  crackle: number;
  flares: number;
  glow: number;
  sparks: number;
  particleCount: number;
  fill: number;
  motion: Motion;
  particleShape: ParticleShape;
  depth: number;
  sway: number;
  twinkle: number;
  haze: number;
  dustSpeed: number;
}

export interface CrystalizedBallProps extends Partial<PresetValues> {
  preset?: Preset;
  theme?: Theme;
  size?: number;
  speed?: number;
  interactive?: boolean;
  hoverStrength?: number;
  intro?: boolean;
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface Palette {
  rim: Rgb;
  rimHot: Rgb;
  rimMid: Rgb;
  rimDeep: Rgb;
  spark: Rgb;
  sparkGlow: Rgb;
  haze: Rgb;
  edge: Rgb;
  tones: Rgb[];
}

export interface Settings extends Omit<PresetValues, 'color'> {
  light: boolean;
  palette: Palette;
  size: number;
  speed: number;
  interactive: boolean;
  hoverStrength: number;
  intro: boolean;
  paused: boolean;
}

export interface StrandData {
  harmonics: number[];
  rates: number[];
  phases: number[];
  flareHarmonics: number[];
  flareRates: number[];
  flarePhases: number[];
}

export interface Arc {
  start: number;
  span: number;
  curl: number;
  life: number;
  duration: number;
  drift: number;
  strength: number;
}
