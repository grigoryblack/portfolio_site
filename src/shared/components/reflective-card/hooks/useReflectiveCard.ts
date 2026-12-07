import { useEffect, useLayoutEffect, type RefObject } from 'react';

import { INTRO_MS } from '../constants';
import type { Settings } from '../types';
import { clamp, createRenderer } from './gl';

type Refs = {
  rootRef: RefObject<HTMLDivElement | null>;
  bodyRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  wakeRef: RefObject<(() => void) | null>;
  settingsRef: RefObject<Settings>;
  generation: number;
  onContextRestored: () => void;
};

/** интро-состояние до первого кадра */
export const useReflectiveIntro = (
  rootRef: RefObject<HTMLDivElement | null>,
  settingsRef: RefObject<Settings>,
) => {
  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root || !settingsRef.current.intro) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    root.style.setProperty('--rc-presence', '0');
    root.style.setProperty('--rc-lift', '14px');
  }, [rootRef, settingsRef]);
};

/** рендер-цикл пластины: тилт за курсором и блики */
export const useReflectiveCard = ({
  rootRef,
  bodyRef,
  canvasRef,
  wakeRef,
  settingsRef,
  generation,
  onContextRestored,
}: Refs) => {
  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const canvas = canvasRef.current;

    if (!root || !body || !canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = createRenderer(canvas);
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    const pointer = { x: 0, y: 0 };
    const size = { width: body.offsetWidth, height: body.offsetHeight, scale: 1 };
    let presence = 1;
    let presenceStart = 0;
    let slowUntil = 0;
    let touchId: number | null = null;
    let raf = 0;
    let last = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== 'hidden';
    let lost = false;

    const write = () => {
      const { enableTilt: tiltOn, tiltStrength: strength } = settingsRef.current;
      const angle = tiltOn && !reduced ? strength : 0;
      const style = root.style;

      style.setProperty('--rc-rotate-x', `${(y.p * angle).toFixed(3)}deg`);
      style.setProperty('--rc-rotate-y', `${(-x.p * angle).toFixed(3)}deg`);
      const eased = 1 - Math.pow(1 - presence, 3);

      style.setProperty('--rc-presence', eased.toFixed(4));
      style.setProperty('--rc-lift', `${((1 - eased) * 14).toFixed(2)}px`);
    };

    let resizePending = false;
    const applyResize = () => {
      size.width = body.offsetWidth;
      size.height = body.offsetHeight;
      size.scale = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(size.width * size.scale));
      const h = Math.max(1, Math.round(size.height * size.scale));

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const frame = (now: number) => {
      raf = 0;

      if (resizePending) {
        resizePending = false;
        applyResize();
      }

      if (lost) return;

      const dt = Math.min(0.05, (now - last) / 1000 || 0);

      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 120;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;

      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }

      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;

      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));

      if (presence < 1) presence = clamp((now - presenceStart) / 650, 0, 1);

      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002 ||
        presence < 1;

      if (!moving) {
        x.p = x.target;
        y.p = y.target;
        x.v = 0;
        y.v = 0;
        light.p = light.target;
      }

      write();

      if (renderer) {
        const s = settingsRef.current;
        const angle = (s.enableTilt && !reduced ? s.tiltStrength : 0) * (Math.PI / 180);

        renderer.renderPlate({
          width: size.width,
          height: size.height,
          rotateX: y.p * angle,
          rotateY: -x.p * angle,
          glare: s.glare * light.p,
          pointerX: pointer.x,
          pointerY: pointer.y,
          settings: s,
        });
      }

      if (moving && visible && pageVisible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;

      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    wakeRef.current = wake;

    const resize = () => {
      resizePending = true;
      wake();
    };

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      slowUntil = 0;
      wake();
    };

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      pointer.x = nx * size.width * 0.5;
      pointer.y = ny * size.height * 0.5;
      aim(nx, ny);
    };

    const release = () => aim(0, 0, false);

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') aimAt(event);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerId === touchId) aimAt(event);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') release();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;

      touchId = event.pointerId;
      aimAt(event);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== touchId) return;

      touchId = null;
      release();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => onContextRestored();

    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });

    resizeObserver.observe(body);
    resize();

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      wake();
    });

    intersection.observe(root);

    const onVisibility = () => {
      pageVisible = document.visibilityState !== 'hidden';
      wake();
    };

    document.addEventListener('visibilitychange', onVisibility);

    if (settingsRef.current.intro && !reduced && generation === 0) {
      x.p = 0.62;
      y.p = -0.55;
      light.p = 1;
      pointer.x = 0.62 * size.width * 0.5;
      pointer.y = -0.55 * size.height * 0.5;
      presence = 0;
      presenceStart = performance.now();
      slowUntil = performance.now() + INTRO_MS;
    }

    write();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      renderer?.dispose();
    };
  }, [generation, bodyRef, canvasRef, rootRef, settingsRef, wakeRef, onContextRestored]);
};
