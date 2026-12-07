import type { CSSProperties, ReactNode } from 'react';

export interface ReflectiveCardProps {
  children?: ReactNode;
  tint?: string;
  metalness?: number;
  roughness?: number;
  blurStrength?: number;
  warp?: number;
  warpScale?: number;
  shine?: number;
  bevel?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  intro?: boolean;
  width?: number | string;
  height?: number | string;
  radius?: number;
  style?: CSSProperties;
}

export interface Settings {
  tint: number[];
  metalness: number;
  roughness: number;
  blurStrength: number;
  warp: number;
  warpScale: number;
  shine: number;
  bevel: number;
  glare: number;
  enableTilt: boolean;
  tiltStrength: number;
  radius: number;
  intro: boolean;
}

export interface PlateFrame {
  width: number;
  height: number;
  rotateX: number;
  rotateY: number;
  glare: number;
  pointerX: number;
  pointerY: number;
  settings: Settings;
}

export type Uniforms = Record<string, WebGLUniformLocation | null>;

export interface Program {
  program: WebGLProgram;
  uniforms: Uniforms;
}
