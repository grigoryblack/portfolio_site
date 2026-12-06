'use client';

import BranchedMenu from '@/shared/components/branched-menu';

import { useIsDesktop } from './hooks/useIsDesktop';
import { useStackMenu } from './hooks/useStackMenu';
import { TechCard } from './techCard';

const MENU_PROPS = {
  color: '#e4e4e7',
  accentColor: '#e4e4e7',
  lineColor: '#3f3f46',
  width: 220,
} as const;

export const StackSection = () => {
  const { groups, menuItems, activeTech, activeValue, activeGroupIndex, setActiveValue } = useStackMenu();
  const isDesktop = useIsDesktop();

  return (
    <div className='mt-10 grid w-full gap-x-10 gap-y-6 md:grid-cols-4'>
      {groups.map((group, gi) => (
        <div key={group.label} className='flex flex-col gap-6'>
          <BranchedMenu
            {...MENU_PROPS}
            items={[menuItems[gi]]}
            defaultOpen={0}
            activeValue={activeValue}
            onSelect={(value) => setActiveValue(value)}
          />

          {isDesktop === false && activeTech && activeGroupIndex === gi ? (
            <TechCard tech={activeTech} />
          ) : null}
        </div>
      ))}

      {isDesktop && activeTech ? (
        <div className='md:col-start-4 md:row-start-1'>
          <TechCard tech={activeTech} />
        </div>
      ) : null}

      <style>{`@keyframes stack-card-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
};
