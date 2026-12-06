'use client';

import { useTranslations } from 'next-intl';

import LineSidebar, { type LineSidebarItem } from '@/shared/components/line-sidebar';

import { ROADMAP_TARGETS } from './constants';
import { PipelineFigure } from './pipelineFigure';

export const WorkRoadmap = () => {
  const t = useTranslations('roadmap');
  const raw = t.raw('items') as { meta: string; label: string }[];

  const items: LineSidebarItem[] = raw.map((it) => ({ meta: it.meta, label: it.label }));

  const handleClick = (index: number) => {
    document.getElementById(ROADMAP_TARGETS[index])?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className='mt-8 mb-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-center md:gap-10'>
      <LineSidebar
        items={items}
        accentColor='#dcf700'
        textColor='#c4c4c4'
        markerColor='#4a4a4a'
        proximityRadius={110}
        maxShift={24}
        falloff='smooth'
        markerLength={48}
        itemGap={12}
        fontSize={0.95}
        onItemClick={handleClick}
      />

      <div className='hidden w-[540px] md:block lg:w-[680px]'>
        <PipelineFigure />
      </div>
    </div>
  );
};
