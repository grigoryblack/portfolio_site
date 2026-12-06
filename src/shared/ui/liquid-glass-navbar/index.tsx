'use client';

/**
 * Nimbus UI · Liquid Navbar — "Waterline"
 * A pill of water. The active drop stretches toward the item you pick, splits into
 * droplets on long jumps and merges back with a ripple. The cursor lifts a meniscus,
 * every tap sends a wave along the pill, and each icon plays its own little scene.
 * Water is drawn by a tiny WebGL shader (only inside the pill, paused off-screen);
 * without WebGL it falls back to a CSS drop. No dependencies besides React.
 * by guglielmogiannattasio.it
 */

import * as React from 'react';

import { DEFAULT_NAVBAR_PROPS, NIMBUS_CSS } from './constants';
import { useLiquidGlass } from './hooks/useLiquidGlass';
import type { LiquidNavbarProps } from './types';

export type { LiquidNavItem, LiquidNavbarProps, NimbusFx } from './types';
export { NimbusIcons } from './icons';

export function LiquidNavbar(props: LiquidNavbarProps) {
  const { items, defaultActive, active, onChange, tone, compact, sound, className, style } = {
    ...DEFAULT_NAVBAR_PROPS,
    ...props,
  };
  const {
    current,
    fx,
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
  } = useLiquidGlass({ items, defaultActive, active, onChange, tone, compact, sound });

  return (
    <nav
      ref={navRef}
      className={['nimbus-nav', className].filter(Boolean).join(' ')}
      data-tone={tone}
      data-gl={gl}
      data-compact={compact === undefined ? undefined : String(compact)}
      data-refract={refract ? 'on' : 'off'}
      aria-label='Main'
      onKeyDown={onKeyDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      style={style}
    >
      <style dangerouslySetInnerHTML={{ __html: NIMBUS_CSS }} />

      <svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
        <filter id='nimbus-refract' x='0' y='0' width='100%' height='100%' colorInterpolationFilters='sRGB'>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.004 0.013'
            numOctaves='2'
            seed='7'
            result='noise'
          />

          <feGaussianBlur in='noise' stdDeviation='1.5' result='soft' />

          <feDisplacementMap
            in='SourceGraphic'
            in2='soft'
            scale='95'
            xChannelSelector='R'
            yChannelSelector='G'
          />
        </filter>
      </svg>

      <span className='nimbus-glass' aria-hidden='true' />

      <canvas className='nimbus-water' ref={canvasRef} aria-hidden='true' />

      <span className='nimbus-drop' ref={dropRef} aria-hidden='true' />

      {items.map((it, i) => {
        const kind = it.fx ?? 'pop';
        const playing = fx.i === i && kind !== 'none';

        const props = {
          ref: (el: HTMLElement | null) => {
            itemRefs.current[i] = el;
          },
          className: 'nimbus-item',
          'aria-current': i === current ? ('page' as const) : undefined,
          onClick: () => select(i),
        };

        const content = (
          <>
            {it.icon && (
              <span
                className='nv-ico'
                key={playing ? fx.n : 0}
                data-fx={playing ? kind : undefined}
                ref={(el) => {
                  iconRefs.current[i] = el;
                }}
              >
                {it.icon}
              </span>
            )}

            <span className='nimbus-label'>{it.label}</span>
          </>
        );

        return it.href ? (
          <a key={it.label + i} {...props} href={it.href} aria-label={it.label}>
            {content}
          </a>
        ) : (
          <button key={it.label + i} {...props} type='button' aria-label={it.label}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}

export default LiquidNavbar;
