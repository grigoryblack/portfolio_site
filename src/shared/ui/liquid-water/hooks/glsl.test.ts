import { describe, expect, it } from 'vitest';

import { FRAG as NAV_FRAG } from '@/shared/ui/liquid-glass-navbar/constants';

import golden from './goldenFrags.json';

/**
 * регрессионный якорь извлечения водного ядра: собранные из компаньонов
 * шейдеры обязаны остаться байт-идентичными дорефакторным версиям —
 * это гарантирует pixel-идентичность рендера
 */
describe('pixel-identity водных шейдеров после извлечения ядра', () => {
  it('navbar FRAG байт-идентичен эталону', () => {
    expect(NAV_FRAG).toBe(golden.navbar);
  });
});
