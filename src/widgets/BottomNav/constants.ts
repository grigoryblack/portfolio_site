import { Briefcase, Layers, Mail, UserRound } from 'lucide-react';

import type { SectionConfig } from './types';

export const SECTION_CONFIGS: SectionConfig[] = [
  { value: 'about', icon: UserRound, fx: 'wave' },
  { value: 'work', icon: Briefcase, fx: 'pop' },
  { value: 'stack', icon: Layers, fx: 'drop' },
  { value: 'contact', icon: Mail, fx: 'plane' },
];

export const NAV_ICON_SIZE = 18;
