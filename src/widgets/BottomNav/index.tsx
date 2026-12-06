'use client';

import FadeContent from '@/shared/components/fade-content';
import { LiquidNavbar } from '@/shared/ui/liquid-glass-navbar';
import { useTone } from '@/shared/hooks/useTone';
import { useActiveSection } from './hooks/useActiveSection';
import { useNavItems } from './hooks/useNavItems';
import { scrollToSection } from './hooks/scrollToSection';

export function BottomNav() {
  const items = useNavItems();
  const tone = useTone();
  const active = useActiveSection();

  return (
    <div className='fixed bottom-6 left-1/2 z-50 -translate-x-1/2'>
      <FadeContent effect='mist' duration={1.8} trigger='mount'>
        <LiquidNavbar items={items} tone={tone} active={active} onChange={scrollToSection} />
      </FadeContent>
    </div>
  );
}
