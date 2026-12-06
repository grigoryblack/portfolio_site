'use client';

import { useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

import { useTone } from '@/shared/hooks/useTone';
import { LiquidButton } from '@/shared/ui/liquid-glass-button';
import { NIMBUS_CSS } from '@/shared/ui/liquid-glass-navbar/constants';
import { useLiquidGlass } from '@/shared/ui/liquid-glass-navbar/hooks/useLiquidGlass';
import { DEFAULT_SELECT_PROPS, SELECT_CSS } from './constants';
import { useLiquidSelect } from './hooks/useLiquidSelect';
import type { LiquidSelectProps } from './types';

export type { LiquidSelectOption, LiquidSelectProps } from './types';

/**
 * Liquid glass select — trigger is the same water pill as LiquidButton;
 * the dropdown is a vertical water pill: the drop rests on the selected
 * option and flows over when the selection changes.
 */
export function LiquidSelect(props: LiquidSelectProps) {
  const { options, value, onChange, tone, size, ariaLabel, className } = {
    ...DEFAULT_SELECT_PROPS,
    ...props,
  };

  const autoTone = useTone();
  const effectiveTone = tone ?? autoTone;

  const { open, highlighted, rootRef, toggle, select, onKeyDown, setHighlighted } = useLiquidSelect({
    options,
    value,
    onChange,
  });

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  const liquidItems = useMemo(() => options.map((o) => ({ label: o.label })), [options]);

  const {
    gl,
    refract,
    navRef,
    canvasRef,
    dropRef,
    itemRefs,
    select: selectLiquid,
  } = useLiquidGlass({
    items: liquidItems,
    orientation: 'vertical',
    defaultActive: selectedIndex,
    active: highlighted >= 0 ? highlighted : selectedIndex,
    tone: effectiveTone,
    sound: false,
    onChange: (i) => select(options[i].value),
  });

  const current = options.find((o) => o.value === value);

  return (
    <div
      ref={rootRef}
      className={['liquid-select', className].filter(Boolean).join(' ')}
      data-tone={effectiveTone}
      data-open={open}
      onKeyDown={onKeyDown}
    >
      <style dangerouslySetInnerHTML={{ __html: SELECT_CSS }} />

      <LiquidButton
        size={size}
        tone={effectiveTone}
        fx='pop'
        ariaLabel={ariaLabel}
        icon={
          <span className='liquid-select-chevron'>
            <ChevronDown size={16} strokeWidth={1.8} />
          </span>
        }
        onClick={toggle}
      >
        {current?.label ?? value}
      </LiquidButton>

      <div
        ref={navRef as React.RefObject<HTMLDivElement>}
        className='nimbus-nav liquid-select-panel'
        data-tone={effectiveTone}
        data-gl={gl}
        data-compact='false'
        data-refract={refract ? 'on' : 'off'}
        style={
          size
            ? ({
                '--n-item-h': `${size}px`,
                '--n-pad': `${Math.max(3, Math.round(size * 0.15))}px`,
              } as React.CSSProperties)
            : undefined
        }
        role='listbox'
        aria-label={ariaLabel}
        aria-hidden={!open}
      >
        <style dangerouslySetInnerHTML={{ __html: NIMBUS_CSS }} />

        <span className='nimbus-glass' aria-hidden='true' />

        <canvas className='nimbus-water' ref={canvasRef} aria-hidden='true' />

        <span className='nimbus-drop' ref={dropRef} aria-hidden='true' />

        {options.map((option, i) => (
          <button
            key={option.value}
            type='button'
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className='nimbus-item liquid-select-option'
            role='option'
            aria-selected={option.value === value}
            data-selected={option.value === value}
            data-highlighted={i === highlighted}
            aria-current={i === selectedIndex ? 'page' : undefined}
            tabIndex={open ? 0 : -1}
            onClick={() => selectLiquid(i)}
            onPointerEnter={() => setHighlighted(i)}
          >
            {option.icon ? (
              <span className='liquid-select-option-icon' aria-hidden='true'>
                {option.icon}
              </span>
            ) : null}

            <span className='nimbus-label'>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default LiquidSelect;
