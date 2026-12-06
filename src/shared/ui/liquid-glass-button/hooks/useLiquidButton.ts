import { useMemo } from 'react';

import { useTone } from '@/shared/hooks/useTone';
import { useLiquidGlass } from '@/shared/ui/liquid-glass-navbar/hooks/useLiquidGlass';
import { buildButtonItems, DEFAULT_BUTTON_PROPS } from '../constants';
import type { LiquidButtonProps } from '../types';

export const useLiquidButton = ({
  fx = DEFAULT_BUTTON_PROPS.fx,
  tone,
  sound = DEFAULT_BUTTON_PROPS.sound,
  onClick,
}: Pick<LiquidButtonProps, 'fx' | 'tone' | 'sound' | 'onClick'>) => {
  const autoTone = useTone();
  const effectiveTone = tone ?? autoTone;

  const items = useMemo(() => buildButtonItems('button', fx), [fx]);

  const liquid = useLiquidGlass({
    items,
    defaultActive: 0,
    active: 0,
    tone: effectiveTone,
    sound,
    onChange: () => onClick?.(),
  });

  return { ...liquid, tone: effectiveTone };
};
