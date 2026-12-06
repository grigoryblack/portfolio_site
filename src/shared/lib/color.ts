/** единый парсер css-цветов для WebGL-компонентов: pure hex + probe-canvas обёртка */

export type RgbTuple = [number, number, number];
export type RgbaTuple = [number, number, number, number];

/** pure-разбор hex без DOM: #rgb/#rrggbb, с ведущим # или без */
export const parseHexColor = (value: string): RgbTuple | null => {
  const text = String(value || '').trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);

  if (!hex) return null;

  const full = hex[1].length === 3 ? hex[1].replace(/./g, (digit) => digit + digit) : hex[1];

  return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16) / 255) as RgbTuple;
};

let probe: CanvasRenderingContext2D | null | undefined;

const getProbe = (): CanvasRenderingContext2D | null => {
  if (probe !== undefined) return probe;

  if (typeof document === 'undefined') {
    probe = null;

    return probe;
  }

  probe = document.createElement('canvas').getContext('2d');

  return probe;
};

/** разрешение любого css-цвета через probe-canvas; null если цвет невалиден или canvas недоступен */
export const probeColor = (value: string): RgbaTuple | null => {
  const ctx = getProbe();

  if (!ctx) return null;

  ctx.fillStyle = '#000000';
  ctx.fillStyle = value;
  const resolved = ctx.fillStyle;

  if (
    resolved === '#000000' &&
    !/^#?0{3,6}$|^black$/i.test(String(value).trim()) &&
    String(value).trim() !== 'rgb(0,0,0)'
  ) {
    // fillStyle не принял значение — цвет невалиден; чёрный при этом разбираем честно
    if (resolved !== String(value).trim().toLowerCase() && parseHexColor(resolved)?.join() === '0,0,0') {
      const isBlack = parseHexColor(value)?.every((v) => v === 0) ?? false;

      if (!isBlack) return null;
    }
  }

  if (resolved.startsWith('#')) {
    const n = parseInt(resolved.slice(1), 16);

    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1];
  }

  const match = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?/i.exec(resolved);

  if (!match) return null;

  return [
    Number(match[1]) / 255,
    Number(match[2]) / 255,
    Number(match[3]) / 255,
    match[4] === undefined ? 1 : Number(match[4]),
  ];
};

/** базовый парсер: probe-canvas, при недоступности canvas — pure hex; иначе fallback */
export const parseColor = (value: string, fallback: RgbTuple): RgbTuple => {
  try {
    const probed = probeColor(value);

    if (probed) return [probed[0], probed[1], probed[2]];

    return parseHexColor(value) ?? fallback;
  } catch {
    return fallback;
  }
};

/** вариант molten-metal: transparent и полностью прозрачный цвет дают null */
export const parseColorNullable = (value: string, fallback: RgbTuple | null): RgbTuple | null => {
  if (value === 'transparent') return null;

  const probed = probeColor(value);

  if (probed) {
    if (probed[3] === 0) return null;

    return [probed[0], probed[1], probed[2]];
  }

  return parseHexColor(value) ?? fallback;
};

/** вариант heatwave: цвет с альфой, невалидный ввод — чёрный прозрачный */
export const parseColorRgba = (value: string): RgbaTuple => {
  if (!value) return [0, 0, 0, 0];

  const probed = probeColor(value);

  if (probed) return probed;

  const hex = parseHexColor(value);

  return hex ? [...hex, 1] : [0, 0, 0, 0];
};
