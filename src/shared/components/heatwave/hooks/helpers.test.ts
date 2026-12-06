import { describe, expect, it } from 'vitest';

import { MAX_COLORS } from '../constants';
import type { HeatwaveSettings } from '../types';
import { buildSettings, clamp, placeSource } from './helpers';

const base: HeatwaveSettings = {
  colors: ['#111111', '#eeeeee'],
  backgroundColor: 'transparent',
  source: 'bottom',
  tilt: 0,
  spacing: 1,
  spread: 1,
  stretch: 1,
  sharpness: 1,
  heat: 1,
  fill: 0.3,
  haze: 0.25,
  shimmer: 0,
  speed: 1,
  grain: 0.25,
  fade: 0,
  opacity: 1,
  intro: true,
  mouseInteraction: true,
  mouseStrength: 1,
  clickWave: true,
  paused: false,
};

describe('clamp', () => {
  it('ограничивает значение диапазоном', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-5, 0, 3)).toBe(0);
    expect(clamp(2, 0, 3)).toBe(2);
  });
});

describe('buildSettings', () => {
  it('сохраняет валидные значения без изменений', () => {
    const s = buildSettings(base);

    expect(s.spacing).toBe(1);
    expect(s.source).toBe('bottom');
    expect(s.colors).toEqual(['#111111', '#eeeeee']);
  });

  it('клампит выходящие за диапазон числовые параметры', () => {
    const s = buildSettings({ ...base, spacing: 99, heat: -4, opacity: 7, mouseStrength: 30 });

    expect(s.spacing).toBe(4);
    expect(s.heat).toBe(0);
    expect(s.opacity).toBe(1);
    expect(s.mouseStrength).toBe(3);
  });

  it('откатывает неизвестный source на bottom', () => {
    const s = buildSettings({ ...base, source: 'diagonal' as HeatwaveSettings['source'] });

    expect(s.source).toBe('bottom');
  });

  it('обрезает палитру до MAX_COLORS и даёт запасной цвет при пустом массиве', () => {
    const many = Array.from({ length: MAX_COLORS + 4 }, (_, i) => `#00000${i}`);

    expect(buildSettings({ ...base, colors: many }).colors).toHaveLength(MAX_COLORS);
    expect(buildSettings({ ...base, colors: [] }).colors).toEqual(['#ffffff']);
  });

  it('подменяет нечисловые значения дефолтами', () => {
    const s = buildSettings({ ...base, spacing: Number.NaN, speed: Number.POSITIVE_INFINITY });

    expect(s.spacing).toBe(1);
    expect(s.speed).toBe(1);
  });
});

describe('placeSource', () => {
  it('bottom — источник внизу по центру без поворота', () => {
    expect(placeSource('bottom', 2)).toEqual({ x: 0.5, y: 0.08, angle: 0, scale: 1 });
  });

  it('top — перевёрнутый угол', () => {
    expect(placeSource('top', 2).angle).toBe(Math.PI);
    expect(placeSource('top', 2).y).toBeCloseTo(0.92);
  });

  it('боковые источники масштабируются по аспекту', () => {
    expect(placeSource('left', 2).scale).toBeCloseTo(0.5);
    expect(placeSource('right', 2).scale).toBeCloseTo(0.5);
  });

  it('center — из середины с увеличенным масштабом', () => {
    const c = placeSource('center', 1.5);

    expect(c).toMatchObject({ x: 0.5, y: 0.5, scale: 1.84 });
  });
});
