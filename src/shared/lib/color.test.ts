import { describe, expect, it } from 'vitest';

import { parseColor, parseColorNullable, parseColorRgba, parseHexColor, probeColor } from './color';

describe('parseHexColor', () => {
  it('разбирает 6-значный hex с # и без', () => {
    expect(parseHexColor('#dcf700')).toEqual([220 / 255, 247 / 255, 0]);
    expect(parseHexColor('dcf700')).toEqual([220 / 255, 247 / 255, 0]);
  });

  it('разбирает 3-значный hex раскрытием цифр', () => {
    expect(parseHexColor('#fff')).toEqual([1, 1, 1]);
    expect(parseHexColor('#000')).toEqual([0, 0, 0]);
  });

  it('возвращает null на невалидный ввод', () => {
    expect(parseHexColor('')).toBeNull();
    expect(parseHexColor('red')).toBeNull();
    expect(parseHexColor('#gggggg')).toBeNull();
    expect(parseHexColor('#12345')).toBeNull();
  });
});

describe('probeColor в jsdom (canvas недоступен)', () => {
  it('возвращает null — probe-canvas не реализован в jsdom', () => {
    expect(probeColor('#dcf700')).toBeNull();
  });
});

describe('parseColor fallback-цепочка', () => {
  it('без canvas разбирает hex чистым парсером', () => {
    expect(parseColor('#dcf700', [1, 1, 1])).toEqual([220 / 255, 247 / 255, 0]);
  });

  it('невалидный ввод отдаёт fallback', () => {
    expect(parseColor('not-a-color', [0.5, 0.5, 0.5])).toEqual([0.5, 0.5, 0.5]);
  });
});

describe('parseColorNullable', () => {
  it('transparent даёт null', () => {
    expect(parseColorNullable('transparent', [1, 1, 1])).toBeNull();
  });

  it('hex разбирается как обычно', () => {
    expect(parseColorNullable('#ffffff', null)).toEqual([1, 1, 1]);
  });

  it('невалидный ввод отдаёт fallback', () => {
    expect(parseColorNullable('junk', null)).toBeNull();
  });
});

describe('parseColorRgba', () => {
  it('пустая строка — чёрный прозрачный', () => {
    expect(parseColorRgba('')).toEqual([0, 0, 0, 0]);
  });

  it('hex даёт альфу 1', () => {
    expect(parseColorRgba('#dcf700')).toEqual([220 / 255, 247 / 255, 0, 1]);
  });
});
