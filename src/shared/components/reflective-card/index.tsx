'use client';

import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

import { BODY_STYLE, DEFAULT_REFLECTIVE_CARD_PROPS, RIM_STYLE, THEME_DARK } from './constants';
import { parseColor as parseCssColor } from '@/shared/lib/color';

import { clamp, toPx } from './hooks/gl';
import { useReflectiveCard, useReflectiveIntro } from './hooks/useReflectiveCard';
import type { ReflectiveCardProps, Settings } from './types';

export type { ReflectiveCardProps } from './types';

const ReflectiveCard = (props: ReflectiveCardProps) => {
  const {
    children,
    tint,
    metalness,
    roughness,
    blurStrength,
    warp,
    warpScale,
    shine,
    bevel,
    glare,
    enableTilt,
    tiltStrength,
    intro,
    width,
    height,
    radius,
    style,
  } = { ...DEFAULT_REFLECTIVE_CARD_PROPS, ...props };
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const [generation, setGeneration] = useState(0);

  const settings: Settings = {
    tint: parseCssColor(tint, [1, 1, 1]).map((channel) => Math.pow(channel, 2.2)),
    metalness: clamp(metalness, 0, 1),
    roughness: clamp(roughness, 0, 1),
    blurStrength: clamp(blurStrength, 0, 40),
    warp: clamp(warp, 0, 2),
    warpScale: clamp(warpScale, 0.2, 4),
    shine: clamp(shine, 0, 3),
    bevel: clamp(bevel, 0, 16),
    glare: clamp(glare, 0, 1),
    enableTilt,
    tiltStrength: clamp(tiltStrength, 0, 30),
    radius: Math.max(0, radius),
    intro,
  };
  const settingsRef = useRef(settings);

  settingsRef.current = settings;

  const restart = useCallback(() => setGeneration((value) => value + 1), []);

  useReflectiveIntro(rootRef, settingsRef);
  useReflectiveCard({
    rootRef,
    bodyRef,
    canvasRef,
    wakeRef,
    settingsRef,
    generation,
    onContextRestored: restart,
  });

  const corner = Math.max(0, radius);
  const cardStyle = {
    ...THEME_DARK,
    '--rc-width': toPx(width),
    '--rc-height': toPx(height),
    '--rc-radius': `${corner}px`,
    '--rc-pad': `${Math.round(clamp(corner * 0.8, 16, 22))}px`,
    '--rc-tile-radius': `${Math.round(clamp(corner * 0.5, 8, 14))}px`,
    width: 'var(--rc-width)',
    height: 'var(--rc-height)',
    perspective: '900px',
    color: 'var(--rc-ink)',
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className='relative box-border max-w-full touch-pan-y select-none'
      style={{ ...cardStyle, ...style }}
    >
      <div ref={bodyRef} className='relative box-border h-full w-full overflow-hidden' style={BODY_STYLE}>
        <canvas ref={canvasRef} className='absolute inset-0 block h-full w-full' aria-hidden='true' />

        <div className='relative z-[1] box-border flex h-full flex-col p-[var(--rc-pad)]'>{children}</div>

        <span className='pointer-events-none absolute inset-0 z-[2] rounded-[inherit]' style={RIM_STYLE} />
      </div>
    </div>
  );
};

const MemoReflectiveCard = memo(ReflectiveCard);

export default MemoReflectiveCard;
export { MemoReflectiveCard as ReflectiveCard };
