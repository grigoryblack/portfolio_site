'use client';

import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkBadge01Icon, FingerPrintIcon } from '@hugeicons/core-free-icons';

import {
  BODY_STYLE,
  DEFAULT_REFLECTIVE_CARD_PROPS,
  RIM_STYLE,
  THEMES,
  TILE_RIM_STYLE,
  TILE_STYLE,
} from './constants';
import { parseColor as parseCssColor } from '@/shared/lib/color';

import { clamp, toPx } from './hooks/gl';
import { useReflectiveCard, useReflectiveIntro } from './hooks/useReflectiveCard';
import type { ReflectiveCardProps, Settings } from './types';

export type { ReflectiveCardProps } from './types';

const ReflectiveCard = (props: ReflectiveCardProps) => {
  const {
    name,
    role,
    badge,
    status,
    statusColor,
    idLabel,
    idValue,
    children,
    photoSrc,
    location,
    theme,
    videoSrc,
    webcam,
    onWebcamError,
    tint,
    metalness,
    roughness,
    blurStrength,
    grayscale,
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
    className,
    style,
  } = { ...DEFAULT_REFLECTIVE_CARD_PROPS, ...props };
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const camRef = useRef<HTMLVideoElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const errorRef = useRef(onWebcamError);
  const [generation, setGeneration] = useState(0);

  const palette = theme === 'light' ? 'light' : 'dark';
  const settings: Settings = {
    tint: parseCssColor(tint, [1, 1, 1]).map((channel) => Math.pow(channel, 2.2)),
    metalness: clamp(metalness, 0, 1),
    roughness: clamp(roughness, 0, 1),
    blurStrength: clamp(blurStrength, 0, 40),
    grayscale: clamp(grayscale, 0, 1),
    warp: clamp(warp, 0, 2),
    warpScale: clamp(warpScale, 0.2, 4),
    shine: clamp(shine, 0, 3),
    bevel: clamp(bevel, 0, 16),
    glare: clamp(glare, 0, 1),
    enableTilt,
    tiltStrength: clamp(tiltStrength, 0, 30),
    radius: Math.max(0, radius),
    theme: palette === 'light' ? 1 : 0,
    intro,
  };
  const settingsRef = useRef(settings);

  settingsRef.current = settings;
  errorRef.current = onWebcamError;

  const restart = useCallback(() => setGeneration((value) => value + 1), []);

  useReflectiveIntro(rootRef, settingsRef);
  useReflectiveCard({
    rootRef,
    bodyRef,
    canvasRef,
    videoRef,
    camRef,
    wakeRef,
    settingsRef,
    generation,
    onContextRestored: restart,
  });

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (!videoSrc) {
      video.removeAttribute('src');
      video.load();
      wakeRef.current?.();

      return;
    }

    video.src = videoSrc;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});

    wakeRef.current?.();

    return () => video.pause();
  }, [videoSrc]);

  useEffect(() => {
    const cam = camRef.current;

    if (!webcam || !cam) return;

    const media = navigator.mediaDevices;

    if (!media || !media.getUserMedia) {
      errorRef.current?.(new Error('Camera access is not available in this browser.'));

      return;
    }

    let stream: MediaStream | null = null;
    let cancelled = false;

    media
      .getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })
      .then((result) => {
        if (cancelled) {
          result.getTracks().forEach((track) => track.stop());

          return;
        }

        stream = result;
        cam.srcObject = result;
        cam.play().catch(() => {});
        wakeRef.current?.();
      })
      .catch((error) => {
        if (!cancelled) errorRef.current?.(error);
      });

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
      cam.srcObject = null;
      wakeRef.current?.();
    };
  }, [webcam]);

  const corner = Math.max(0, radius);
  const cardStyle = {
    ...THEMES[palette],
    '--rc-width': toPx(width),
    '--rc-height': toPx(height),
    '--rc-radius': `${corner}px`,
    '--rc-pad': `${Math.round(clamp(corner * 0.8, 16, 22))}px`,
    '--rc-tile-radius': `${Math.round(clamp(corner * 0.5, 8, 14))}px`,
    '--rc-status': statusColor,
    width: 'var(--rc-width)',
    height: 'var(--rc-height)',
    perspective: '900px',
    color: 'var(--rc-ink)',
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`relative box-border max-w-full touch-pan-y select-none ${className}`.trim()}
      style={{ ...cardStyle, ...style }}
    >
      <div ref={bodyRef} className='relative box-border h-full w-full overflow-hidden' style={BODY_STYLE}>
        <canvas ref={canvasRef} className='absolute inset-0 block h-full w-full' aria-hidden='true' />

        <div className='relative z-[1] box-border flex h-full flex-col p-[var(--rc-pad)]'>
          {children ?? (
            <>
              {(badge || status) && (
                <div className='flex items-center gap-3 text-[13px] leading-5'>
                  {badge && (
                    <span className='inline-flex items-center gap-1.5 font-medium [color:var(--rc-ink)]'>
                      <HugeiconsIcon icon={CheckmarkBadge01Icon} size={16} strokeWidth={1.8} />

                      {badge}
                    </span>
                  )}

                  {status && (
                    <span className='ml-auto inline-flex items-center gap-2 [color:var(--rc-muted)]'>
                      <span className='h-1.5 w-1.5 rounded-full [background:var(--rc-status)]' />

                      {status}
                    </span>
                  )}
                </div>
              )}

              {photoSrc && (
                <div className='mt-4 mb-4 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[var(--rc-tile-radius)]'>
                  <img src={photoSrc} alt={name ?? ''} className='h-full w-full object-cover' />
                </div>
              )}

              <div className='mt-auto'>
                {name && (
                  <h3 className='m-0 text-[24px] font-medium leading-[1.15] tracking-[-0.02em] [color:var(--rc-ink)] [text-wrap:balance]'>
                    {name}
                  </h3>
                )}

                {role && (
                  <p className='mb-0 mt-1 text-[14px] leading-[1.4] [color:var(--rc-muted)]'>{role}</p>
                )}

                {location && (
                  <p className='mb-0 mt-1 text-[12px] leading-[1.4] [color:var(--rc-muted)]'>{location}</p>
                )}
              </div>

              {(idLabel || idValue) && (
                <div className='mt-6 flex items-end justify-between gap-4'>
                  <div className='flex min-w-0 flex-col gap-1'>
                    {idLabel && (
                      <span className='text-[12px] leading-4 [color:var(--rc-muted)]'>{idLabel}</span>
                    )}

                    {idValue && (
                      <span className='overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[15px] leading-5 tracking-[0.02em] tabular-nums [color:var(--rc-ink)]'>
                        {idValue}
                      </span>
                    )}
                  </div>

                  <span
                    className='relative box-border flex h-11 w-11 flex-none items-center justify-center'
                    style={TILE_STYLE}
                  >
                    <span
                      className='pointer-events-none absolute inset-0 rounded-[inherit]'
                      style={TILE_RIM_STYLE}
                    />

                    <HugeiconsIcon icon={FingerPrintIcon} size={22} strokeWidth={1.6} />
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        <span className='pointer-events-none absolute inset-0 z-[2] rounded-[inherit]' style={RIM_STYLE} />
      </div>

      <video
        ref={videoRef}
        className='pointer-events-none absolute left-0 top-0 h-px w-px opacity-0'
        muted
        loop
        playsInline
        crossOrigin='anonymous'
        aria-hidden='true'
      />

      <video
        ref={camRef}
        className='pointer-events-none absolute left-0 top-0 h-px w-px opacity-0'
        muted
        playsInline
        aria-hidden='true'
      />
    </div>
  );
};

const MemoReflectiveCard = memo(ReflectiveCard);

export default MemoReflectiveCard;
export { MemoReflectiveCard as ReflectiveCard };
