'use client';

import type { CSSProperties } from 'react';

import { DEFAULT_LINE_SIDEBAR_PROPS } from './constants';
import { useLineSidebar } from './hooks/useLineSidebar';
import type { LineSidebarProps } from './types';

export type { LineSidebarItem, LineSidebarProps } from './types';

const LineSidebar = (rawProps: LineSidebarProps) => {
  const props = {
    ...DEFAULT_LINE_SIDEBAR_PROPS,
    ...Object.fromEntries(Object.entries(rawProps).filter(([, v]) => v !== undefined)),
  } as Required<Omit<LineSidebarProps, 'onItemClick' | 'className'>> & LineSidebarProps;
  const {
    items,
    accentColor,
    textColor,
    markerColor,
    showIndex,
    showMarker,
    proximityRadius,
    maxShift,
    falloff,
    markerLength,
    markerGap,
    tickScale,
    scaleTick,
    itemGap,
    fontSize,
    smoothing,
    defaultActive,
    onItemClick,
    className,
  } = props;

  const { listRef, itemRefs, activeIndex, handlePointerMove, handlePointerLeave, handleClick } =
    useLineSidebar({
      proximityRadius,
      falloff,
      smoothing,
      defaultActive: defaultActive ?? null,
      onItemClick,
    });

  const tickClass = showMarker
    ? `after:absolute after:left-[calc(-1*var(--marker-length)-var(--marker-gap))] after:top-[calc(100%+var(--item-gap)/2)] after:h-px after:opacity-50 after:content-[''] last:after:content-none after:[background-color:var(--marker-color)] after:[width:calc(var(--marker-length)*var(--tick-scale))] ${
        scaleTick
          ? 'after:origin-left after:[transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.6))]'
          : 'after:-translate-y-1/2'
      }`
    : '';

  return (
    <nav
      className={`relative flex justify-start${showMarker ? ' [padding-left:calc(var(--marker-length)+var(--marker-gap))]' : ''}${className ? ` ${className}` : ''}`}
      style={
        {
          '--accent-color': accentColor,
          '--text-color': textColor,
          '--marker-color': markerColor,
          '--marker-length': `${markerLength}px`,
          '--marker-gap': `${markerGap}px`,
          '--tick-scale': tickScale,
          '--max-shift': `${maxShift}px`,
          '--item-gap': `${itemGap}px`,
          '--font-size': `${fontSize}rem`,
          '--smoothing': `${smoothing}ms`,
        } as CSSProperties
      }
    >
      <ul
        ref={listRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className='m-0 flex list-none flex-col py-4 [gap:var(--item-gap)]'
      >
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => handleClick(index, item)}
            className={`relative cursor-pointer before:absolute before:-inset-x-12 before:-inset-y-[6px] before:content-[''] ${tickClass}`}
          >
            {showMarker && (
              <span
                aria-hidden='true'
                className='absolute left-[calc(-1*var(--marker-length)-var(--marker-gap))] top-1/2 h-px w-[length:var(--marker-length)] origin-left [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))] [transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.5))]'
              />
            )}

            <span className='relative inline-flex items-baseline leading-[1.2] [color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--text-color))] [font-size:var(--font-size)] [transform:translateX(calc(var(--effect,0)*var(--max-shift)))]'>
              {showIndex && (
                <span className='mr-[0.6rem] font-mono text-[0.85em] [color:var(--foreground)] [opacity:calc(var(--effect,0)*0.5+0.5)]'>
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}

              {item.meta ? (
                <span className='mr-4 font-mono text-[0.75em] whitespace-nowrap [color:var(--foreground)] [opacity:calc(var(--effect,0)*0.5+0.5)]'>
                  {item.meta}
                </span>
              ) : null}

              <span>{item.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LineSidebar;
