import { useEffect, useRef, useState, type MutableRefObject, type RefObject } from 'react';

import { INTRO_SECONDS, MAX_COLORS, MAX_RENDER_DIM, MAX_WAVES, WAVE_SECONDS } from '../constants';
import type { HeatwaveSettings, Pulse } from '../types';
import { parseColorRgba } from '@/shared/lib/color';

import { clamp, createProgram, placeSource } from './helpers';

export function useHeatwave(settingsRef: MutableRefObject<HeatwaveSettings>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return undefined;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = () => {
      if (cancelled) return undefined;

      const gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'default',
      });

      if (!gl) return undefined;

      const scene = createProgram(gl);

      if (!scene) return undefined;

      const vao = gl.createVertexArray();
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const colorData = new Float32Array(MAX_COLORS * 3);
      const waveData = new Float32Array(MAX_WAVES * 2);
      const background = [0, 0, 0, 0];
      const state = {
        time: 0,
        flow: 0,
        clock: 0,
        frame: 0,
        surge: 0,
        intro: settingsRef.current.intro && !reduce && !settingsRef.current.paused ? 0 : INTRO_SECONDS + 1,
        width: 1,
        height: 1,
        paletteKey: '',
        backgroundKey: '',
        colorCount: 1,
        pointer: { x: 0, y: 0, inside: false, placed: false },
        cursor: { x: 0.5, y: 0.5, glow: 0, energy: 0 },
        trail: { x: 0.5, y: 0.5 },
        drag: { x: 0, y: 0 },
        waves: [] as Pulse[],
      };
      let raf = 0;
      let last = 0;
      let visible = true;
      let alive = true;
      let lost = false;

      const syncColors = (s: HeatwaveSettings) => {
        const key = s.colors.join('|');

        if (key !== state.paletteKey) {
          state.paletteKey = key;
          colorData.fill(0);
          s.colors.forEach((color, index) => colorData.set(parseColorRgba(color).slice(0, 3), index * 3));
          state.colorCount = s.colors.length;
        }

        if (s.backgroundColor !== state.backgroundKey) {
          state.backgroundKey = s.backgroundColor;
          const [r, g, b, a] = parseColorRgba(s.backgroundColor);

          background[0] = r;
          background[1] = g;
          background[2] = b;
          background[3] = a > 0.5 ? 1 : 0;
        }
      };

      const render = () => {
        if (lost) return;

        const s = settingsRef.current;

        syncColors(s);
        const w = canvas.width;
        const h = canvas.height;
        const aspect = state.width / state.height;
        const place = placeSource(s.source, aspect);
        const u = scene.uniforms;

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, w, h);
        gl.disable(gl.BLEND);
        gl.useProgram(scene.program);
        gl.bindVertexArray(vao);
        gl.uniform2f(u.uRes, w, h);
        gl.uniform1f(u.uTime, state.time);
        gl.uniform3fv(u.uColors, colorData);
        gl.uniform1f(u.uColorCount, state.colorCount);
        gl.uniform4f(u.uBackground, background[0], background[1], background[2], background[3]);
        gl.uniform2f(u.uOrigin, place.x, place.y);
        gl.uniform1f(u.uScale, place.scale);
        gl.uniform1f(u.uAngle, place.angle + (s.tilt * Math.PI) / 180);
        gl.uniform1f(u.uSpacing, s.spacing);
        gl.uniform1f(u.uSpread, s.spread);
        gl.uniform1f(u.uStretch, 0.68 / s.stretch);
        gl.uniform1f(u.uSharpness, s.sharpness);
        gl.uniform1f(u.uHeat, s.heat);
        gl.uniform1f(u.uFill, s.fill);
        gl.uniform1f(u.uHaze, s.haze * 0.1);
        gl.uniform1f(u.uGrain, s.grain);
        gl.uniform1f(u.uSeed, state.frame);
        gl.uniform1f(u.uShimmer, s.shimmer);
        gl.uniform1f(u.uFlow, state.flow);
        const { cursor } = state;
        const lens = cursor.glow * Math.min(0.3, 0.1 * s.mouseStrength);
        const warmth = cursor.glow * s.mouseStrength * (0.28 + 0.5 * cursor.energy);

        gl.uniform4f(
          u.uCursor,
          (cursor.x - place.x) * aspect * place.scale,
          (cursor.y - place.y) * place.scale,
          warmth,
          lens,
        );
        gl.uniform2f(u.uDrag, state.drag.x * aspect * place.scale, state.drag.y * place.scale);
        waveData.fill(0);
        state.waves.forEach((pulse, index) => {
          const age = state.clock - pulse.start;
          const life = clamp(1 - age / WAVE_SECONDS, 0, 1);

          waveData[index * 2] = -0.4 + age * 3.8;
          waveData[index * 2 + 1] = 0.7 * Math.pow(life, 1.6) * pulse.strength;
        });
        gl.uniform2fv(u.uWaves, waveData);
        const rampUp = clamp(state.intro / INTRO_SECONDS, 0, 1);
        const eased = 1 - (1 - rampUp) * (1 - rampUp);

        gl.uniform2f(u.uIntro, rampUp >= 1 ? 1000 : -0.6 + eased * 10.6, rampUp >= 1 ? 0 : 1 - eased);
        gl.uniform1f(u.uFade, s.fade);
        gl.uniform1f(u.uOpacity, s.opacity);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindVertexArray(null);
      };

      const resize = () => {
        const s = settingsRef.current;
        const width = Math.max(1, container.clientWidth);
        const height = Math.max(1, container.clientHeight);
        const base = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
        const longest = Math.max(width, height) * base;
        const ratio = longest > MAX_RENDER_DIM ? (base * MAX_RENDER_DIM) / longest : base;
        const pixelWidth = Math.max(1, Math.round(width * ratio));
        const pixelHeight = Math.max(1, Math.round(height * ratio));

        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }

        state.width = width;
        state.height = height;
        render();
      };

      const frame = (now: number) => {
        raf = 0;

        if (!alive || !visible || document.hidden || lost) return;

        const s = settingsRef.current;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;

        last = now;
        const moving = !s.paused && !reduce;
        const { pointer, cursor, trail } = state;

        if (moving) {
          state.clock += dt;
          state.frame = (state.frame + 1) % 4096;
          state.intro += dt;
          state.surge *= Math.exp(-dt / 0.6);
          state.time += dt * s.speed * (1 + state.surge * 2.5);
          state.flow += dt * (0.7 + Math.abs(s.speed) * 0.3);
          state.waves = state.waves.filter((pulse) => state.clock - pulse.start < WAVE_SECONDS);
        } else if (state.intro < INTRO_SECONDS) {
          state.intro = INTRO_SECONDS + 1;
        }

        const active = s.mouseInteraction && pointer.inside && !reduce;
        const glowGoal = active ? 1 : 0;

        if (dt > 0) {
          if (active) {
            const px = pointer.x / state.width;
            const py = 1 - pointer.y / state.height;
            const follow = 1 - Math.exp(-dt / 0.06);
            const stepX = (px - cursor.x) * follow;
            const stepY = (py - cursor.y) * follow;

            cursor.x += stepX;
            cursor.y += stepY;
            const aspect = state.width / state.height;
            const pace = Math.hypot(stepX * aspect, stepY) / dt;

            cursor.energy += (Math.min(1, pace * 0.8) - cursor.energy) * (1 - Math.exp(-dt / 0.25));
          } else {
            cursor.energy *= Math.exp(-dt / 0.4);
          }

          const lag = 1 - Math.exp(-dt / 0.22);

          trail.x += (cursor.x - trail.x) * lag;
          trail.y += (cursor.y - trail.y) * lag;
          const limit = 0.035 * Math.min(s.mouseStrength, 2) * cursor.glow;
          const aspect = state.width / state.height;
          const pullX = (cursor.x - trail.x) * 0.7;
          const pullY = (cursor.y - trail.y) * 0.7;
          const pull = Math.hypot(pullX * aspect, pullY);
          const scale = pull > limit ? limit / pull : 1;

          state.drag.x = pullX * scale;
          state.drag.y = pullY * scale;
          cursor.glow += (glowGoal - cursor.glow) * (1 - Math.exp(-dt / (active ? 0.3 : 0.55)));
        }

        render();
        const settling =
          Math.hypot(cursor.x - trail.x, cursor.y - trail.y) > 0.0005 ||
          cursor.energy > 0.002 ||
          Math.abs(glowGoal - cursor.glow) > 0.002;

        if (moving || settling) raf = requestAnimationFrame(frame);
        else last = 0;
      };

      const wake = () => {
        if (!raf && alive && visible && !document.hidden && !lost) raf = requestAnimationFrame(frame);
      };

      const locate = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
      };

      const onPointerMove = (event: PointerEvent) => {
        const spot = locate(event);
        const { pointer, cursor, trail } = state;

        if (spot.inside && !pointer.placed && cursor.glow < 0.05) {
          cursor.x = spot.x / Math.max(state.width, 1);
          cursor.y = 1 - spot.y / Math.max(state.height, 1);
          trail.x = cursor.x;
          trail.y = cursor.y;
        }

        pointer.x = spot.x;
        pointer.y = spot.y;
        pointer.inside = spot.inside;
        pointer.placed = spot.inside;
        wake();
      };

      const onPointerDown = (event: PointerEvent) => {
        const s = settingsRef.current;

        if (!s.mouseInteraction || !s.clickWave || event.button !== 0 || reduce || s.paused) return;

        if (
          event.target instanceof Element &&
          event.target.closest('a, button, input, textarea, select, label, [role="button"]')
        )
          return;

        const spot = locate(event);

        if (!spot.inside) return;

        state.surge = Math.min(1.5, state.surge + 1);
        state.waves.push({ start: state.clock, strength: Math.min(1.5, 0.5 + 0.5 * s.mouseStrength) });

        while (state.waves.length > MAX_WAVES) state.waves.shift();

        wake();
      };

      const onPointerLeave = () => {
        state.pointer.inside = false;
        state.pointer.placed = false;
        wake();
      };

      const onVisibility = () => {
        last = 0;
        wake();
      };

      const onLost = (event: Event) => {
        event.preventDefault();
        lost = true;
        cancelAnimationFrame(raf);
        raf = 0;
      };

      const onRestored = () => setGeneration((value) => value + 1);

      const resizeObserver = new ResizeObserver(resize);

      resizeObserver.observe(container);
      const intersection = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);

        if (visible) {
          last = 0;
          wake();
        }
      });

      intersection.observe(container);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown);
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
      document.addEventListener('visibilitychange', onVisibility);
      canvas.addEventListener('webglcontextlost', onLost);
      canvas.addEventListener('webglcontextrestored', onRestored);
      resize();
      wake();
      wakeRef.current = () => {
        if (!raf) render();

        wake();
      };

      return () => {
        alive = false;
        cancelAnimationFrame(raf);
        wakeRef.current = null;
        resizeObserver.disconnect();
        intersection.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        document.documentElement.removeEventListener('pointerleave', onPointerLeave);
        document.removeEventListener('visibilitychange', onVisibility);
        canvas.removeEventListener('webglcontextlost', onLost);
        canvas.removeEventListener('webglcontextrestored', onRestored);

        if (!gl.isContextLost()) {
          gl.deleteVertexArray(vao);
          gl.deleteProgram(scene.program);
        }
      };
    };

    // тяжёлый webgl-init уводим с критического пути первой отрисовки (TBT)
    const idleId = window.requestIdleCallback?.(
      () => {
        cleanup = start();
      },
      { timeout: 1500 },
    );
    const timer = idleId
      ? 0
      : window.setTimeout(() => {
          cleanup = start();
        }, 400);

    return () => {
      cancelled = true;

      if (idleId) window.cancelIdleCallback?.(idleId);
      else clearTimeout(timer);

      cleanup?.();
    };
  }, [generation, settingsRef]);

  return { containerRef, canvasRef, wakeRef };
}
