'use client';

import { useEffect, useRef } from 'react';

import { DEFAULT_HEATWAVE_PROPS } from './constants';
import { buildSettings } from './hooks/helpers';
import { useHeatwave } from './hooks/useHeatwave';
import type { HeatwaveProps, HeatwaveSettings } from './types';

export type { HeatwaveProps } from './types';

const Heatwave = (props: HeatwaveProps) => {
  const {
    colors,
    backgroundColor,
    source,
    tilt,
    spacing,
    spread,
    stretch,
    sharpness,
    heat,
    fill,
    haze,
    shimmer,
    speed,
    grain,
    fade,
    opacity,
    intro,
    mouseInteraction,
    mouseStrength,
    clickWave,
    paused,
    dpr,
    className = '',
    ...rest
  } = props;

  const merged = { ...DEFAULT_HEATWAVE_PROPS, ...props } as HeatwaveSettings;
  const settings = buildSettings(merged);
  const settingsRef = useRef(settings);

  settingsRef.current = settings;

  const { containerRef, canvasRef, wakeRef } = useHeatwave(settingsRef);

  useEffect(() => {
    wakeRef.current?.();
  });

  return (
    <div
      ref={containerRef}
      className={['relative h-full w-full overflow-hidden', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <canvas ref={canvasRef} className='absolute inset-0 block h-full w-full' aria-hidden='true' />
    </div>
  );
};

export default Heatwave;
export { Heatwave };
