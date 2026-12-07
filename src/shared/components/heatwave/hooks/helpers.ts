import { MAX_COLORS, SOURCES } from '../constants';
import type { HeatwaveSettings, HeatwaveSource, Program } from '../types';
import { FRAGMENT, UNIFORMS, VERTEX } from '../constants';

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const num = (value: unknown, fallback: number) => {
  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : fallback;
};

export function buildSettings(s: HeatwaveSettings): HeatwaveSettings {
  const palette = (Array.isArray(s.colors) && s.colors.length ? s.colors : ['#ffffff'])
    .slice(0, MAX_COLORS)
    .map(String);

  return {
    ...s,
    colors: palette,
    backgroundColor: 'transparent',
    paused: false,
    dpr: undefined,
    source: (SOURCES.includes(s.source) ? s.source : 'bottom') as HeatwaveSource,
    tilt: clamp(num(s.tilt, 0), -180, 180),
    spacing: clamp(num(s.spacing, 1), 0.2, 4),
    spread: clamp(num(s.spread, 1), 0.1, 6),
    stretch: clamp(num(s.stretch, 1), 0.25, 4),
    sharpness: clamp(num(s.sharpness, 1), 0.1, 6),
    heat: clamp(num(s.heat, 1), 0, 4),
    fill: clamp(num(s.fill, 0.3), 0, 1),
    haze: clamp(num(s.haze, 0.25), 0, 1),
    shimmer: clamp(num(s.shimmer, 0), 0, 2),
    speed: clamp(num(s.speed, 1), -10, 10),
    grain: clamp(num(s.grain, 0.25), 0, 1),
    fade: clamp(num(s.fade, 0), 0, 1),
    opacity: clamp(num(s.opacity, 1), 0, 1),
    mouseStrength: clamp(num(s.mouseStrength, 1), 0, 3),
  };
}

const compileShader = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);

  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    console.error(gl.getShaderInfoLog(shader));
  }

  return shader;
};

export function createProgram(gl: WebGL2RenderingContext): Program | null {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vertex && fragment ? gl.createProgram() : null;

  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);

    if (fragment) gl.deleteShader(fragment);

    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (!gl.isContextLost()) console.error(gl.getProgramInfoLog(program));

    gl.deleteProgram(program);

    return null;
  }

  const uniforms: Record<string, WebGLUniformLocation | null> = {};

  for (const name of UNIFORMS) uniforms[name] = gl.getUniformLocation(program, name);

  return { program, uniforms };
}

export function placeSource(source: HeatwaveSource, aspect: number) {
  if (source === 'top') return { x: 0.5, y: 0.92, angle: Math.PI, scale: 1 };

  if (source === 'left') return { x: 0.08, y: 0.5, angle: Math.PI / 2, scale: 1 / aspect };

  if (source === 'right') return { x: 0.92, y: 0.5, angle: -Math.PI / 2, scale: 1 / aspect };

  if (source === 'center') return { x: 0.5, y: 0.5, angle: 0, scale: 1.84 };

  return { x: 0.5, y: 0.08, angle: 0, scale: 1 };
}
