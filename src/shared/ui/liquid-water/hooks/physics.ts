import type { Rip } from '../types';

/** общие примитивы водной физики — байт-идентичные части шагов navbar и toggle */

/** пружинное приближение скаляра к цели: v += (k·(target−x) − c·v)·dt */
export const springVelocity = (x: number, v: number, target: number, k: number, c: number, dt: number) =>
  v + (k * (target - x) - c * v) * dt;

/** старение и отбраковка ряби — одинакова во всех водных компонентах */
export const RIPPLE_LIFETIME = 2.4;

export function ageRipples(rips: Rip[], dt: number): Rip[] {
  rips.forEach((p) => (p.age += dt));

  return rips.filter((p) => p.age < RIPPLE_LIFETIME);
}

/** плавное нарастание/затухание силы мениска у курсора */
export function easeMouseStrength(current: number, on: boolean, dt: number): number {
  return current + ((on ? 1 : 0) - current) * Math.min(1, dt * 7);
}

/** тест поддержки SVG-рефракции в backdrop-filter (Chromium, не Firefox) */
export function supportsRefraction() {
  if (typeof window === 'undefined' || typeof CSS === 'undefined') return false;

  const ua = navigator.userAgent;

  return (
    /Chrome\/|Chromium\/|Edg\//.test(ua) &&
    !/Firefox\//.test(ua) &&
    !!CSS.supports?.('backdrop-filter', 'url(#a)')
  );
}
