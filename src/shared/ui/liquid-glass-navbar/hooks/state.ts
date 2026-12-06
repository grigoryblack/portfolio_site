import { initWaterGL } from '@/shared/ui/liquid-water/hooks/gl';

import { FRAG, GL_UNIFORMS, VERT } from '../constants';
import type { WaterState } from '../types';

export function makeState(): WaterState {
  return {
    a: { x: 0, v: 0 },
    b: { x: 0, v: 0 },
    sy: { s: 1, v: 0 },
    lead: 0,
    lagFrom: 0,
    sats: [],
    rips: [],
    t: { x: 0, cy: 0, q: 0, r: 21 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: false },
    moving: false,
    split: false,
    ready: false,
    w: 0,
    h: 0,
    visible: true,
    reduce: false,
    raf: 0,
    last: 0,
    time: 0,
    glc: null,
  };
}

export function initGL(canvas: HTMLCanvasElement) {
  return initWaterGL(canvas, FRAG, VERT, GL_UNIFORMS);
}
