'use client';

import { NIMBUS_CSS } from '@/shared/ui/liquid-glass-navbar/constants';
import { DEFAULT_BUTTON_PROPS } from './constants';
import { useLiquidButton } from './hooks/useLiquidButton';
import type { LiquidButtonProps } from './types';

export type { LiquidButtonProps } from './types';

/**
 * Liquid glass pill button — same water as the liquid navbar:
 * the pill is filled with water, taps send ripples, the cursor lifts a meniscus.
 */
export function LiquidButton(props: LiquidButtonProps) {
  const { children, icon, fx, tone, sound, size, href, download, target, rel, ariaLabel, className, style } =
    { ...DEFAULT_BUTTON_PROPS, ...props };

  const {
    tone: effectiveTone,
    fx: fxState,
    gl,
    refract,
    navRef,
    canvasRef,
    dropRef,
    itemRefs,
    iconRefs,
    select,
    onKeyDown,
    onPointerMove,
    onPointerLeave,
    onPointerDown,
  } = useLiquidButton({ fx, tone, sound, onClick: props.onClick });

  const playing = fxState.i === 0 && fx !== 'none';

  const content = (
    <>
      {icon ? (
        <span
          className='nv-ico'
          key={playing ? fxState.n : 0}
          data-fx={playing ? fx : undefined}
          ref={(el) => {
            iconRefs.current[0] = el;
          }}
        >
          {icon}
        </span>
      ) : null}

      <span className='nimbus-label'>{children}</span>
    </>
  );

  const itemProps = {
    ref: (el: HTMLElement | null) => {
      itemRefs.current[0] = el;
    },
    className: 'nimbus-item',
    'aria-current': 'page' as const,
    onClick: () => select(0),
  };

  return (
    <div
      ref={navRef as React.RefObject<HTMLDivElement>}
      className={['nimbus-nav', className].filter(Boolean).join(' ')}
      data-tone={effectiveTone}
      data-gl={gl}
      data-compact='false'
      data-refract={refract ? 'on' : 'off'}
      role='presentation'
      onKeyDown={onKeyDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      style={
        size
          ? ({
              ...style,
              '--n-item-h': `${size}px`,
              '--n-pad': `${Math.max(3, Math.round(size * 0.15))}px`,
            } as React.CSSProperties)
          : style
      }
    >
      <style dangerouslySetInnerHTML={{ __html: NIMBUS_CSS }} />

      <span className='nimbus-glass' aria-hidden='true' />

      <canvas className='nimbus-water' ref={canvasRef} aria-hidden='true' />

      <span className='nimbus-drop' ref={dropRef} aria-hidden='true' />

      {href ? (
        <a {...itemProps} href={href} download={download} target={target} rel={rel} aria-label={ariaLabel}>
          {content}
        </a>
      ) : (
        <button {...itemProps} type='button' aria-label={ariaLabel}>
          {content}
        </button>
      )}
    </div>
  );
}

export default LiquidButton;
