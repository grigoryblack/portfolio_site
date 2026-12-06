'use client';

import type { CSSProperties } from 'react';
import { motion } from 'motion/react';

import { DEFAULT_DECRYPTED_PROPS, FADE_FLOOR, SETTLE } from './constants';
import { useDecryptedText } from './hooks/useDecryptedText';
import type { DecryptedTextProps } from './types';

export { CYRILLIC_CHARS, DEFAULT_DECRYPTED_PROPS } from './constants';
export type { DecryptedTextProps } from './types';

const isSpace = (char: string) => /\s/.test(char);

export default function DecryptedText({ text, ...rest }: DecryptedTextProps) {
  const {
    speed,
    maxIterations,
    sequential,
    revealDirection,
    useOriginalCharsOnly,
    characters,
    className,
    parentClassName,
    encryptedClassName,
    animateOn,
    clickMode,
    effect,
    scrambleColor,
    loop,
    loopDelay,
    hoverRadius,
    ...props
  } = { ...DEFAULT_DECRYPTED_PROPS, ...rest };

  const { containerRef, cellsRef, frame, groups, chars, animateProps, step } = useDecryptedText({
    text,
    speed,
    maxIterations,
    sequential,
    revealDirection,
    useOriginalCharsOnly,
    characters,
    animateOn,
    clickMode,
    effect,
    loop,
    loopDelay,
    hoverRadius,
  });

  const tinted = Boolean(scrambleColor);
  const fading = effect === 'fade';
  const flipping = effect === 'flip';
  const settles = tinted || fading;

  const glyphStyle = (index: number): CSSProperties | undefined => {
    const squeeze = frame.squeeze[index] ?? 1;

    return squeeze < 1 ? { transform: `scaleX(${squeeze})` } : undefined;
  };

  const cellClass = (revealed: boolean) =>
    [revealed && !flipping ? '' : 'relative inline-block', revealed ? className : encryptedClassName]
      .filter(Boolean)
      .join(' ');

  const cellStyle = (index: number, revealed: boolean): CSSProperties => {
    const style: CSSProperties = {};

    if (settles) style.transition = revealed ? SETTLE : `color 0.12s linear, opacity ${step}ms linear`;

    if (tinted && !revealed) {
      const amount = Math.round((frame.tint[index] ?? 1) * 100);

      style.color =
        amount >= 100 ? scrambleColor : `color-mix(in srgb, ${scrambleColor} ${amount}%, currentColor)`;
    }

    if (fading) style.opacity = revealed ? 1 : (frame.dim[index] ?? FADE_FLOOR);

    return style;
  };

  return (
    <motion.span
      ref={containerRef}
      className={`inline-block whitespace-pre-wrap ${parentClassName}`}
      {...animateProps}
      {...props}
    >
      <span className='sr-only'>{chars.join('')}</span>

      <span aria-hidden='true'>
        {groups.map((group) =>
          typeof group === 'string' ? (
            group
          ) : (
            <span key={group.key} className='whitespace-nowrap'>
              {group.letters.map((index) => {
                const char = chars[index];
                const revealed = frame.revealed[index] ?? true;

                return (
                  <span
                    key={index}
                    ref={(node) => {
                      cellsRef.current[index] = node;
                    }}
                    className={cellClass(revealed)}
                    style={cellStyle(index, revealed)}
                  >
                    {revealed ? (
                      char
                    ) : (
                      <>
                        <span className='invisible'>{char}</span>

                        <span className='absolute top-0 left-1/2 -translate-x-1/2' style={glyphStyle(index)}>
                          {frame.shown[index] ?? char}
                        </span>
                      </>
                    )}
                  </span>
                );
              })}
            </span>
          ),
        )}
      </span>
    </motion.span>
  );
}
