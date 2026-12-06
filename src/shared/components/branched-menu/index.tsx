'use client';

import { createElement, type CSSProperties } from 'react';

import { DEFAULT_BRANCHED_MENU_PROPS, MARK } from './constants';
import { useBranchedMenu } from './hooks/useBranchedMenu';
import type { BranchedMenuProps } from './types';

export type { BranchedMenuChild, BranchedMenuItem, BranchedMenuProps } from './types';

const BranchedMenu = (rawProps: BranchedMenuProps) => {
  const props = {
    ...DEFAULT_BRANCHED_MENU_PROPS,
    ...Object.fromEntries(Object.entries(rawProps).filter(([, v]) => v !== undefined)),
  };
  const {
    items,
    defaultOpen,
    defaultActive,
    activeValue,
    onSelect,
    onToggle,
    color,
    accentColor,
    lineColor,
    width,
    rowHeight,
    indent,
    trunk,
    radius,
    lineWidth,
    fontSize,
    drawDuration,
    foldDuration,
    className,
  } = props as Required<Omit<BranchedMenuProps, 'onSelect' | 'onToggle' | 'className'>> & BranchedMenuProps;

  const { navRef, heads, markerRef, open, active, select, toggle, bodyHeight, rowY } = useBranchedMenu({
    items,
    defaultOpen,
    defaultActive,
    activeValue,
    onSelect,
    onToggle,
    rowHeight,
    fontSize,
  });

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const branch = (k: number) =>
    `M ${trunk} ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const reach = (k: number) =>
    `M ${trunk} 0 V ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const length = (k: number) => rowY(k) - r + (Math.PI * r) / 2 + (endX - trunk - r);

  return (
    <nav
      ref={navRef}
      className={`relative flex w-fit max-w-[min(var(--bm-w),100%)] flex-col pl-3.5 leading-[1.2] [color:var(--bm-ink)] [font-family:inherit] [font-size:var(--bm-font)] before:absolute before:top-2 before:bottom-0 before:left-0 before:w-0.5 before:rounded-[1px] before:[background:linear-gradient(to_bottom,var(--bm-line)_0%,var(--bm-line)_55%,transparent_100%)] before:content-['']${className ? ` ${className}` : ''}`}
      style={
        {
          '--bm-w': `${width}px`,
          '--bm-ink': color,
          '--bm-accent': accentColor,
          '--bm-line': lineColor,
          '--bm-font': `${fontSize}px`,
          '--bm-row': `${rowHeight}px`,
          '--bm-indent': `${indent}px`,
          '--bm-line-w': lineWidth,
          '--bm-draw': `${drawDuration}ms`,
          '--bm-muted': `color-mix(in srgb, ${color} 55%, transparent)`,
          '--bm-fold': `${foldDuration}ms`,
        } as CSSProperties
      }
    >
      <span
        ref={markerRef}
        className='absolute -top-px left-0 z-[1] h-4 w-0.5 rounded-[1px] opacity-0 [background:var(--bm-accent)] [transition:top_220ms_cubic-bezier(0.23,1,0.32,1),opacity_150ms_ease] data-[on]:opacity-100 motion-reduce:[transition:opacity_150ms_ease]'
        style={{ height: MARK }}
        aria-hidden='true'
      />

      {items.map((item, i) => {
        const kids = item.children;
        const isOpen = kids ? open.has(i) : false;
        const leafValue = item.value ?? item.label;
        const leafActive = !kids && leafValue === active;
        const bodyH = kids ? bodyHeight(kids.length) : 0;

        return (
          <div
            key={item.value ?? item.label}
            className='group/section flex flex-col'
            data-open={isOpen ? '' : undefined}
          >
            <button
              ref={(el) => {
                heads.current[i] = el;
              }}
              type='button'
              className='m-0 block cursor-pointer border-0 bg-transparent py-[9px] text-left font-medium outline-none [color:var(--bm-muted)] [font-family:inherit] [font-size:calc(var(--bm-font)+1px)] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] group-data-[open]/section:[color:var(--bm-ink)] data-[active]:[color:var(--bm-ink)] hover:[color:var(--bm-ink)]'
              aria-expanded={kids ? isOpen : undefined}
              aria-current={leafActive ? 'true' : undefined}
              data-active={leafActive ? '' : undefined}
              onClick={() => (kids ? toggle(i) : select(leafValue, item))}
            >
              {item.label}
            </button>

            {kids ? (
              <div className='grid [grid-template-rows:0fr] [transition:grid-template-rows_var(--bm-fold)_cubic-bezier(0.23,1,0.32,1)] group-data-[open]/section:[grid-template-rows:1fr] motion-reduce:transition-none'>
                <div className='min-h-0 overflow-hidden'>
                  <div className='relative box-border py-1.5' style={{ height: bodyH }}>
                    <svg
                      className='pointer-events-none absolute top-0 left-0 overflow-visible opacity-0 [transition:opacity_200ms_ease] group-data-[open]/section:opacity-100 group-data-[open]/section:[transition:opacity_250ms_ease_100ms]'
                      width={indent}
                      height={bodyH}
                      aria-hidden='true'
                    >
                      <path
                        className='fill-none [stroke:var(--bm-line)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round]'
                        d={`M ${trunk} 0 V ${rowY(kids.length - 1) - r}`}
                      />

                      {kids.map((kid, k) => (
                        <path
                          key={kid.value}
                          className='fill-none [stroke:var(--bm-line)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round]'
                          d={branch(k)}
                        />
                      ))}

                      {kids.map((kid, k) => (
                        <path
                          key={kid.value}
                          className='fill-none [stroke:var(--bm-accent)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round] [transition:stroke-dashoffset_var(--bm-draw)_cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'
                          d={reach(k)}
                          style={{
                            strokeDasharray: length(k),
                            strokeDashoffset: kid.value === active ? 0 : length(k),
                          }}
                        />
                      ))}
                    </svg>

                    {kids.map((kid) => (
                      <button
                        key={kid.value}
                        type='button'
                        className='m-0 box-border flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent py-0 pr-0 text-left outline-none [height:var(--bm-row)] [padding-left:var(--bm-indent)] [color:var(--bm-muted)] [font-family:inherit] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] hover:[color:var(--bm-ink)] data-[active]:font-medium data-[active]:[color:var(--bm-accent)]'
                        aria-current={kid.value === active ? 'true' : undefined}
                        data-active={kid.value === active ? '' : undefined}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => select(kid.value, kid)}
                      >
                        {kid.icon ? (
                          <span className='inline-flex flex-none' aria-hidden='true'>
                            {createElement(kid.icon, { size: 16, strokeWidth: 1.8 })}
                          </span>
                        ) : null}

                        <span className='whitespace-nowrap'>{kid.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
};

export default BranchedMenu;
