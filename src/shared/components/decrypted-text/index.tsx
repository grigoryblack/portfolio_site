'use client';

import type { CSSProperties } from 'react';

import { DEFAULT_DECRYPTED_PROPS } from './constants';
import { useDecryptedText } from './hooks/useDecryptedText';
import type { DecryptedTextProps } from './types';

export { CYRILLIC_CHARS, DEFAULT_DECRYPTED_PROPS } from './constants';
export type { DecryptedTextProps } from './types';

/** текст-дешифровка: буквы скремблируются и слева направо открываются при попадании во вьюпорт */
export default function DecryptedText({ text, ...rest }: DecryptedTextProps) {
  const { speed, characters } = { ...DEFAULT_DECRYPTED_PROPS, ...rest };

  const { containerRef, frame, groups, chars } = useDecryptedText({
    text,
    speed,
    characters,
  });

  const glyphStyle = (index: number): CSSProperties | undefined => {
    const squeeze = frame.squeeze[index] ?? 1;

    return squeeze < 1 ? { transform: `scaleX(${squeeze})` } : undefined;
  };

  return (
    <span ref={containerRef} className='inline-block whitespace-pre-wrap'>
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
                  <span key={index} className={revealed ? undefined : 'relative inline-block'}>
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
    </span>
  );
}
