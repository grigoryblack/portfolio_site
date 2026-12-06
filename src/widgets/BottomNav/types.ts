import type { LucideIcon } from 'lucide-react';

import type { NimbusFx } from '@/shared/ui/liquid-glass-navbar';

export type SectionValue = 'about' | 'work' | 'stack' | 'contact';

export type SectionConfig = {
  value: SectionValue;
  icon: LucideIcon;
  fx: NimbusFx;
};
