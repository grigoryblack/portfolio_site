import type { HTMLMotionProps } from 'motion/react';

export interface DecryptedTextProps extends HTMLMotionProps<'span'> {
  text: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: 'start' | 'end' | 'center' | 'random';
  useOriginalCharsOnly?: boolean;
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: 'view' | 'hover' | 'inViewHover' | 'click';
  clickMode?: 'once' | 'toggle';
  effect?: 'scramble' | 'flip' | 'fade';
  scrambleColor?: string;
  loop?: boolean;
  loopDelay?: number;
  hoverRadius?: number;
}

export interface Frame {
  shown: string[];
  revealed: boolean[];
  tint: number[];
  dim: number[];
  squeeze: number[];
}

export interface FontMetrics {
  font: string;
  spacing: number;
}

export interface Run {
  forward: boolean;
  cycle: boolean;
  iteration: number;
  queue: (number | null)[];
}

export interface RunOptions {
  from?: boolean[];
  cycle?: boolean;
  lead?: number;
}

export interface Engine {
  tick: () => void;
  paint: () => void;
  startRun: (forward: boolean, options?: RunOptions) => void;
  stopRun: () => void;
  ensureTicker: () => void;
  refit: () => void;
}

export type Point = { x: number; y: number };

export type Group = string | { key: number; letters: number[] };
