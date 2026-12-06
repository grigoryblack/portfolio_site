import { describe, expect, it } from 'vitest';

import { buildPalette, clamp, easeOut, seeded, smooth, wrapAngle } from './helpers';

describe('clamp/smooth/easeOut', () => {
  it('clamp ограничивает диапазоном', () => {
    expect(clamp(10, 0, 5)).toBe(5);
    expect(clamp(-1, 0, 5)).toBe(0);
  });

  it('smooth даёт 0 и 1 на краях и 0.5 посередине', () => {
    expect(smooth(0, 1, -1)).toBe(0);
    expect(smooth(0, 1, 2)).toBe(1);
    expect(smooth(0, 1, 0.5)).toBeCloseTo(0.5);
  });

  it('easeOut монотонно вырастает от 0 до 1', () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
    expect(easeOut(0.5)).toBeGreaterThan(0.5);
  });
});

describe('wrapAngle', () => {
  it('заворачивает угол в диапазон [-π, π)', () => {
    expect(wrapAngle(0)).toBe(0);
    expect(wrapAngle(Math.PI / 2)).toBeCloseTo(Math.PI / 2);
    expect(wrapAngle(Math.PI * 2 + 0.3)).toBeCloseTo(0.3);
    expect(wrapAngle(-Math.PI * 2.5)).toBeCloseTo(-Math.PI / 2);
    // π и -π — один угол; реализация отдаёт нижнюю границу диапазона
    expect(Math.abs(wrapAngle(Math.PI * 3))).toBeCloseTo(Math.PI);
  });
});

describe('seeded', () => {
  it('детерминированная последовательность для одного seed', () => {
    const a = seeded(42);
    const b = seeded(42);

    expect(a()).toBe(b());
    expect(a()).toBe(b());
  });

  it('значения в диапазоне [0, 1)', () => {
    const rnd = seeded(7);

    for (let i = 0; i < 100; i++) {
      const v = rnd();

      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('buildPalette', () => {
  it('тёмная тема: rim совпадает с базовым цветом, тона в допустимых границах', () => {
    const base: [number, number, number] = [0.86, 0.97, 0];
    const palette = buildPalette(base, false);

    expect(palette.rim).toEqual(base);
    expect(palette.tones).toHaveLength(5);

    const flat = [...Object.values(palette).filter(Array.isArray), ...palette.tones];

    for (const c of flat) {
      if (c.length !== 3) continue;

      c.forEach((v) => {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(1);
      });
    }
  });

  it('rimHot светлее базового, rimDeep темнее (по яркости каналов)', () => {
    const palette = buildPalette([0.5, 0.5, 0.5], false);
    const lum = (c: number[]) => c[0] + c[1] + c[2];

    expect(lum(palette.rimHot)).toBeGreaterThan(lum(palette.rim));
    expect(lum(palette.rimDeep)).toBeLessThan(lum(palette.rim));
  });
});
