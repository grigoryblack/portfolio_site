import { useEffect, useMemo, useRef, useState } from 'react';

import { DEFAULT_DECRYPTED_PROPS } from '../constants';
import type { DecryptedTextProps, FontMetrics, Frame, Group } from '../types';

const isSpace = (char: string) => /\s/.test(char);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

const glyphWidths = new Map<string, Map<string, number>>();
let measureContext: CanvasRenderingContext2D | null = null;

const readFont = (node: Element): FontMetrics => {
  const style = window.getComputedStyle(node);

  return {
    font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
    spacing: parseFloat(style.letterSpacing) || 0,
  };
};

const advance = (font: string, glyph: string): number => {
  let widths = glyphWidths.get(font);

  if (!widths) {
    widths = new Map<string, number>();
    glyphWidths.set(font, widths);
  }

  let width = widths.get(glyph);

  if (width === undefined) {
    measureContext = measureContext || document.createElement('canvas').getContext('2d');

    if (!measureContext) return 0;

    measureContext.font = font;
    width = measureContext.measureText(glyph).width;
    widths.set(glyph, width);
  }

  return width;
};

type Input = Required<Pick<DecryptedTextProps, 'text' | 'speed' | 'characters'>>;

/** движок дешифровки: при попадании во вьюпорт буквы слева направо перестают скремблироваться */
export const useDecryptedText = ({ text, speed, characters }: Input) => {
  const chars = useMemo(() => Array.from(String(text ?? '')), [text]);

  const pool = useMemo(() => {
    const letters = chars.filter((char) => !isSpace(char));
    const source = Array.from(characters ?? DEFAULT_DECRYPTED_PROPS.characters);

    return source.length ? source : letters;
  }, [chars, characters]);

  const step = Math.max(16, speed);

  const [frame, setFrame] = useState<Frame>(() => {
    const revealed = chars.map((char) => isSpace(char));

    return {
      shown: chars.map((char, index) =>
        revealed[index] ? char : pool[((char.codePointAt(0) ?? 0) + index * 7) % pool.length],
      ),
      revealed,
      squeeze: chars.map(() => 1),
    };
  });

  const containerRef = useRef<HTMLSpanElement>(null);
  const maskRef = useRef<boolean[]>(frame.revealed);
  const fontRef = useRef<FontMetrics | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const queueRef = useRef<number[]>([]);
  const playedRef = useRef(false);

  const fit = (index: number, glyph: string): number => {
    const node = containerRef.current;

    if (!fontRef.current && node) fontRef.current = readFont(node);

    const metrics = fontRef.current;

    if (!metrics) return 1;

    const room = advance(metrics.font, chars[index] ?? glyph) + metrics.spacing;
    const need = advance(metrics.font, glyph) + metrics.spacing;

    return need > room + 0.01 ? Math.round(Math.max(0.05, room / need) * 1000) / 1000 : 1;
  };

  const paint = () => {
    const mask = maskRef.current;
    const next: Frame = { shown: [], revealed: [], squeeze: [] };

    chars.forEach((char, index) => {
      const hidden = !isSpace(char) && !mask[index];
      const glyph = hidden ? pool[Math.floor(Math.random() * pool.length)] : char;

      next.revealed.push(!hidden);
      next.shown.push(glyph);
      next.squeeze.push(hidden ? fit(index, glyph) : 1);
    });

    setFrame(next);
  };

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const tick = () => {
      const index = queueRef.current.shift();

      if (index !== undefined)
        maskRef.current = maskRef.current.map((shown, i) => (i === index ? true : shown));

      paint();

      if (queueRef.current.length === 0) {
        clearInterval(timerRef.current);
        timerRef.current = undefined;
      }
    };

    const startRun = () => {
      if (prefersReducedMotion()) {
        maskRef.current = chars.map(() => true);
        paint();

        return;
      }

      queueRef.current = chars
        .map((char, index) => (isSpace(char) || maskRef.current[index] ? -1 : index))
        .filter((i) => i >= 0);
      timerRef.current = setInterval(tick, step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        if (!playedRef.current) {
          playedRef.current = true;
          startRun();
        }

        observer.disconnect();
      },
      { threshold: 0.1 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearInterval(timerRef.current);
      timerRef.current = undefined;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chars, step]);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(() => {
      const metrics = readFont(node);

      glyphWidths.delete(metrics.font);
      fontRef.current = metrics;

      setFrame((previous) => ({
        ...previous,
        squeeze: previous.shown.map((glyph, index) => (previous.revealed[index] ? 1 : fit(index, glyph))),
      }));
    });

    observer.observe(node);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groups = useMemo(() => {
    const result: Group[] = [];
    let word: { key: number; letters: number[] } | null = null;

    chars.forEach((char, index) => {
      if (isSpace(char)) {
        result.push(char);
        word = null;

        return;
      }

      if (!word) {
        word = { key: index, letters: [] };
        result.push(word);
      }

      word.letters.push(index);
    });

    return result;
  }, [chars]);

  return { containerRef, frame, groups, chars };
};
