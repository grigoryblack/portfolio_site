import type { LiquidNavItem } from '@/shared/ui/liquid-glass-navbar';

import { SECTION_CONFIGS } from '../constants';

export const scrollToSection = (index: number, _item: LiquidNavItem) => {
  const section = SECTION_CONFIGS[index];

  if (!section) return;

  const target = document.getElementById(section.value);

  if (!target) return;

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${section.value}`);
};
