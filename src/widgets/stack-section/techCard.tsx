'use client';

import { ReflectiveCard } from '@/shared/components/reflective-card';

import { STACK_ICONS } from './constants';
import type { StackTech } from './types';

export const TechCard = ({ tech }: { tech: StackTech }) => {
  const Icon = STACK_ICONS[tech.value];

  return (
    <div key={tech.value} className='[animation:stack-card-in_.4s_cubic-bezier(0.22,1,0.36,1)]'>
      <ReflectiveCard
        width='100%'
        height='auto'
        style={{ maxWidth: 380 }}
        tint='#ffffff'
        metalness={1}
        roughness={0.3}
        blurStrength={6}
        shine={1}
        glare={0.5}
        grayscale={1}
        warp={0.6}
        warpScale={1}
        bevel={3}
        tiltStrength={2}
        radius={16}
        badge=''
        status=''
        idLabel=''
        idValue=''
        enableTilt
      >
        <div className='flex flex-col gap-3'>
          <div className='flex items-center gap-3'>
            {Icon ? (
              <span className='flex h-9 w-9 flex-none items-center justify-center rounded-[var(--rc-tile-radius)] border border-[#dcf700]/30 bg-[#dcf700]/10 text-[#dcf700]'>
                <Icon size={18} strokeWidth={1.8} />
              </span>
            ) : null}

            <div className='flex min-w-0 flex-col'>
              <span className='text-[16px] font-medium leading-[1.2] [color:var(--rc-ink)]'>
                {tech.label}
              </span>

              <span className='font-mono text-[11px] leading-[1.4] [color:var(--rc-muted)]'>
                {tech.level}
              </span>
            </div>
          </div>

          <p className='m-0 text-[13px] leading-[1.5] [color:var(--rc-muted)]'>{tech.desc}</p>
        </div>
      </ReflectiveCard>
    </div>
  );
};
