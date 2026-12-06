import type { CSSProperties, ReactNode } from 'react';

export interface ReflectiveCardProps {
  name?: string;
  role?: string;
  badge?: string;
  status?: string;
  statusColor?: string;
  idLabel?: string;
  idValue?: string;
  children?: ReactNode;
  photoSrc?: string;
  location?: string;
  theme?: 'dark' | 'light';
  videoSrc?: string;
  webcam?: boolean;
  onWebcamError?: (error: Error) => void;
  tint?: string;
  metalness?: number;
  roughness?: number;
  blurStrength?: number;
  grayscale?: number;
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
  className?: string;
  style?: CSSProperties;
}

export interface Settings {
  tint: number[];
  metalness: number;
  roughness: number;
  blurStrength: number;
  grayscale: number;
  warp: number;
  warpScale: number;
  shine: number;
  bevel: number;
  glare: number;
  enableTilt: boolean;
  tiltStrength: number;
  radius: number;
  theme: number;
  intro: boolean;
}

export interface Source {
  element: HTMLVideoElement;
  src: string;
  time: number;
  ready: boolean;
  failed: boolean;
  width: number;
  height: number;
  mix: number;
}

export interface EnvFrame {
  width: number;
  height: number;
  scale: number;
  blur: number;
  roughness: number;
  video: Source;
  cam: Source;
}

export interface PlateFrame {
  width: number;
  height: number;
  rotateX: number;
  rotateY: number;
  capture: number;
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

export interface Target {
  texture: WebGLTexture | null;
  framebuffer: WebGLFramebuffer | null;
  width: number;
  height: number;
}

export type SourceKey = 'video' | 'cam';
