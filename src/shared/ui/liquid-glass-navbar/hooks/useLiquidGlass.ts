import * as React from 'react';

import { PAD, PANEL_CORNER_RADIUS } from '../constants';
import type { LiquidNavItem } from '../types';
import { ageRipples, easeMouseStrength, supportsRefraction } from '@/shared/ui/liquid-water/hooks/physics';

import { initGL, makeState } from './state';

type UseLiquidGlassArgs = {
  items: LiquidNavItem[];
  /** horizontal pill (nav) or vertical list (dropdown) */
  orientation?: 'horizontal' | 'vertical';
  defaultActive: number;
  active?: number;
  onChange?: (index: number, item: LiquidNavItem) => void;
  tone: 'light' | 'dark';
  compact?: boolean;
  sound: boolean;
};

export function useLiquidGlass({
  orientation = 'horizontal',
  items,
  defaultActive,
  active,
  onChange,
  tone,
  compact,
  sound,
}: UseLiquidGlassArgs) {
  const vertical = orientation === 'vertical';
  const verticalRef = React.useRef(vertical);

  verticalRef.current = vertical;
  const [inner, setInner] = React.useState(defaultActive);
  const current = active ?? inner;

  const navRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const dropRef = React.useRef<HTMLSpanElement>(null);
  const itemRefs = React.useRef<(HTMLElement | null)[]>([]);
  const iconRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const audio = React.useRef<AudioContext | null>(null);
  const st = React.useRef(makeState());

  const [gl, setGl] = React.useState<'on' | 'off'>('on');
  const [refract, setRefract] = React.useState(false);
  const [fx, setFx] = React.useState({ i: -1, n: 0 });

  const dark = tone === 'dark' ? 1 : 0;
  const darkRef = React.useRef(dark);

  darkRef.current = dark;

  /* ---- drawing ---- */
  const draw = React.useCallback(() => {
    const s = st.current;
    const T = s.t;
    const sep = Math.abs(s.a.x - s.b.x);
    const thin = Math.min(sep / (2 * (s.q + T.r) || 1), 1);
    const r = T.r * (1 - 0.3 * thin);

    if (s.glc) {
      const { gl: g, u } = s.glc;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight);
      g.uniform2f(u.uRes, s.w + PAD * 2, s.h + PAD * 2);
      g.uniform1f(u.uDpr, dpr);
      g.uniform1f(u.uTime, s.time);
      g.uniform4f(u.uPill, PAD, PAD, s.w, s.h);
      g.uniform1f(u.uPillR, verticalRef.current ? PANEL_CORNER_RADIUS : s.h / 2);

      const blobs = new Float32Array(24);
      const sy = new Float32Array(6).fill(1);
      const head = s.lead === 0 ? s.a : s.b;
      const tail = s.lead === 0 ? s.b : s.a;

      // в вертикальном режиме оси транспонируются: физика идёт вдоль нарисованной вертикали
      const v = verticalRef.current;
      const hx = v ? T.cy : head.x;
      const hy = v ? head.x : T.cy;
      const tx = v ? T.cy : tail.x;
      const ty = v ? tail.x : T.cy;

      blobs.set(
        [
          hx,
          hy,
          s.q * (1 - 0.25 * thin),
          T.r * (1 - 0.12 * thin),
          tx,
          ty,
          s.q * (1 - 0.8 * thin),
          T.r * (1 - 0.5 * thin),
        ],
        0,
      );
      sy[0] = sy[1] = s.sy.s;
      s.sats.slice(0, 4).forEach((d, i) => blobs.set(v ? [d.y, d.x, 0, d.r] : [d.x, d.y, 0, d.r], 8 + i * 4));
      g.uniform4fv(u.uBlob, blobs);
      g.uniform1fv(u.uSy, sy);

      const rips = new Float32Array(24);

      s.rips.slice(-6).forEach((p, i) => rips.set([p.x, p.y, p.age, p.amp], i * 4));
      g.uniform4fv(u.uRip, rips);

      g.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.s);
      g.uniform1f(u.uDark, darkRef.current);
      g.uniform1f(u.uAmb, s.reduce ? 0 : 1);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLES, 0, 3);
    } else if (dropRef.current) {
      const left = Math.min(s.a.x, s.b.x) - s.q - r - PAD;
      const width = sep + 2 * (s.q + r);

      dropRef.current.style.width = `${width}px`;
      dropRef.current.style.transform = `translateX(${left}px) scaleY(${s.sy.s})`;
    }
  }, []);

  /* ---- physics ---- */
  const step = React.useCallback((dt: number, now: number) => {
    const s = st.current;
    const T = s.t;

    s.time += dt;
    s.q += (T.q - s.q) * Math.min(1, dt * 12);

    const bodies = [s.a, s.b];
    let still = true;

    if (s.reduce) {
      s.a.x = s.b.x = T.x;
      s.a.v = s.b.v = 0;
      s.sy.s = 1;
      s.sats = [];
    } else {
      bodies.forEach((B, i) => {
        const lead = i === s.lead;
        const k = lead ? 210 : 72;
        const c = lead ? 25 : 13;
        const f = !lead && now < s.lagFrom ? 0.08 : 1;

        B.v += (k * (T.x - B.x) - c * B.v) * dt * f;
        B.x += B.v * dt;

        const extent = verticalRef.current ? s.h : s.w;
        // капсула всегда горизонтальна: вдоль оси движения в вертикали выступает только радиус
        const qMotion = verticalRef.current ? 0 : s.q;
        const lo = PAD + 6 + qMotion + T.r - 3;
        const hi = PAD + extent - 6 - qMotion - T.r + 3;

        if (B.x < lo || B.x > hi) {
          s.sy.v -= Math.min(Math.abs(B.v), 900) * 0.0016;
          B.x = Math.max(lo, Math.min(hi, B.x));
          B.v *= -0.25;
        }

        if (Math.abs(T.x - B.x) > 0.3 || Math.abs(B.v) > 3) still = false;
      });

      const L = bodies[s.lead];
      const syT = 1 - 0.2 * Math.min(Math.abs(L.v) / 1500, 1);

      s.sy.v += (280 * (syT - s.sy.s) - 9 * s.sy.v) * dt;
      s.sy.s += s.sy.v * dt;

      if (Math.abs(s.sy.s - 1) > 0.002 || Math.abs(s.sy.v) > 0.02) still = false;

      // break the neck: spawn droplets between head and tail
      const sep = Math.abs(s.a.x - s.b.x);
      const r = T.r * (1 - 0.3 * Math.min(sep / (2 * (T.q + T.r) || 1), 1));

      if (!s.split && s.moving && sep - 2 * T.q - 2 * r > -6) {
        s.split = true;

        const lo = bodies[1 - s.lead];
        const hi = bodies[s.lead];

        [0.3, 0.5, 0.72].forEach((t, j) => {
          s.sats.push({
            x: lo.x + (hi.x - lo.x) * t + (Math.random() - 0.5) * 6,
            y: T.cy + (Math.random() - 0.5) * 10,
            vx: (lo.v + hi.v) * 0.45,
            vy: (Math.random() - 0.5) * 60,
            r: 5 + Math.random() * 3 - j * 0.5,
            k: 70 + Math.random() * 90,
          });
        });
      }

      s.sats = s.sats.filter((d) => {
        d.vx += (d.k * (T.x - d.x) - 9 * d.vx) * dt;
        d.vy += (90 * (T.cy - d.y) - 7 * d.vy) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.x = Math.max(PAD + 8 + d.r, Math.min(PAD + (verticalRef.current ? s.h : s.w) - 8 - d.r, d.x));
        d.y = Math.max(T.cy - T.r + d.r, Math.min(T.cy + T.r - d.r, d.y));

        if (Math.abs(T.x - d.x) < T.q + T.r * 0.5) d.r -= dt * 26;

        return d.r > 0.6;
      });

      if (s.sats.length) still = false;
    }

    if (s.moving && still) {
      s.moving = false;

      if (s.split || !s.reduce) s.rips.push({ x: T.x, y: T.cy, age: 0, amp: s.split ? 1.2 : 0.7 });
    }

    s.rips = ageRipples(s.rips, dt);

    s.mouse.s = easeMouseStrength(s.mouse.s, s.mouse.on, dt);
  }, []);

  const loop = React.useCallback(() => {
    const s = st.current;

    if (s.raf) return;

    s.last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);

      s.last = now;
      step(dt, now);
      draw();

      const busy = s.moving || s.rips.length || s.sats.length || s.mouse.s > 0.01;

      // ambient water keeps moving while visible; reduced-motion only animates on change
      if (s.visible && (!s.reduce || busy)) s.raf = requestAnimationFrame(tick);
      else s.raf = 0;
    };

    s.raf = requestAnimationFrame(tick);
  }, [draw, step]);

  /* ---- layout ---- */
  const measure = React.useCallback(() => {
    const nav = navRef.current;
    const el = itemRefs.current[current];

    if (!nav || !el) return;

    const s = st.current;

    s.w = nav.offsetWidth;
    s.h = nav.offsetHeight;

    const T = s.t;

    T.r = el.offsetHeight / 2;
    T.q = Math.max(0, el.offsetWidth / 2 - T.r);
    T.cy = verticalRef.current
      ? PAD + el.offsetLeft + el.offsetWidth / 2
      : PAD + el.offsetTop + el.offsetHeight / 2;

    const nx = verticalRef.current
      ? PAD + el.offsetTop + el.offsetHeight / 2
      : PAD + el.offsetLeft + el.offsetWidth / 2;

    if (!s.ready) {
      s.a.x = s.b.x = nx;
      s.q = T.q;
      s.ready = true;
    } else if (Math.abs(nx - T.x) > 0.5) {
      s.lead = Math.abs(nx - s.a.x) <= Math.abs(nx - s.b.x) ? 0 : 1;
      s.lagFrom = performance.now() + 70;
      s.moving = true;
      s.split = false;
    }

    T.x = nx;

    const cv = canvasRef.current;

    if (cv) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = s.w + PAD * 2;
      const Hh = s.h + PAD * 2;

      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(Hh * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(Hh * dpr);
        cv.style.width = `${W}px`;
        cv.style.height = `${Hh}px`;
      }
    }

    loop();
  }, [current, loop]);

  React.useEffect(() => {
    setRefract(supportsRefraction());

    const s = st.current;

    s.reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const cv = canvasRef.current;

    s.glc = cv ? initGL(cv) : null;

    if (!s.glc) setGl('off');

    const lost = (e: Event) => {
      e.preventDefault();
      s.glc = null;
      setGl('off');
    };

    cv?.addEventListener('webglcontextlost', lost);

    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;

      if (s.visible) loop();
    });

    if (navRef.current) io.observe(navRef.current);

    const vis = () => {
      s.visible = document.visibilityState === 'visible';

      if (s.visible) loop();
    };

    document.addEventListener('visibilitychange', vis);

    return () => {
      cv?.removeEventListener('webglcontextlost', lost);
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [loop]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, items.length, compact]);

  const measureRef = React.useRef(measure);

  measureRef.current = measure;

  React.useEffect(() => {
    let lastW = -1;

    const ro = new ResizeObserver(() => {
      const w = navRef.current?.offsetWidth ?? 0;

      if (w !== lastW) {
        lastW = w;
        st.current.ready = false;
        measureRef.current();
      }
    });

    if (navRef.current) ro.observe(navRef.current);

    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    loop();
  }, [tone, loop]);

  /* ---- interaction ---- */
  const local = (clientX: number, clientY: number) => {
    const r = navRef.current!.getBoundingClientRect();

    return { x: clientX - r.left + PAD, y: clientY - r.top + PAD };
  };

  const ripple = (x: number, y: number, amp: number) => {
    const s = st.current;

    if (s.reduce) return;

    s.rips.push({ x, y, age: 0, amp });
    loop();
  };

  const iconCenter = (i: number) => {
    const el = iconRefs.current[i];

    if (!el) return null;

    const b = el.getBoundingClientRect();

    return local(b.left + b.width / 2, b.top + b.height / 2);
  };

  const plip = () => {
    if (!sound) return;

    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = (audio.current ||= new AC());
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();

      o.type = 'sine';
      o.frequency.setValueAtTime(420 + Math.random() * 80, t);
      o.frequency.exponentialRampToValueAtTime(1500, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.18);
    } catch {
      /* audio is best-effort */
    }
  };

  const select = (i: number) => {
    const kind = items[i]?.fx ?? (items[i]?.icon ? 'pop' : 'none');

    setFx((f) => ({ i, n: f.n + 1 }));
    plip();

    const c = iconCenter(i);

    if (c && kind === 'drop') setTimeout(() => ripple(c.x, st.current.t.cy, 1.4), 430);

    if (c && kind === 'plane') ripple(c.x, c.y, 0.6);

    if (i !== current) {
      if (active === undefined) setInner(i);

      onChange?.(i, items[i]);
    } else {
      onChange?.(i, items[i]);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const nextKey = verticalRef.current ? 'ArrowDown' : 'ArrowRight';
    const prevKey = verticalRef.current ? 'ArrowUp' : 'ArrowLeft';

    if (e.key !== nextKey && e.key !== prevKey) return;

    e.preventDefault();

    const n = (current + (e.key === nextKey ? 1 : -1) + items.length) % items.length;

    select(n);
    itemRefs.current[n]?.focus();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;

    const p = local(e.clientX, e.clientY);
    const s = st.current;

    s.mouse.x = p.x;
    s.mouse.y = p.y;
    s.mouse.on = true;
    loop();
  };

  const onPointerLeave = () => {
    st.current.mouse.on = false;
    loop();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const p = local(e.clientX, e.clientY);

    ripple(p.x, p.y, 0.8);
  };

  return {
    current,
    fx,
    gl,
    refract,
    navRef,
    canvasRef,
    dropRef,
    itemRefs,
    iconRefs,
    select,
    onKeyDown,
    onPointerMove,
    onPointerLeave,
    onPointerDown,
  };
}
