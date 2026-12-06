'use client';

import DecryptedText from '@/shared/components/decrypted-text';

import type { SectionHeadingProps } from './types';

export type { SectionHeadingProps } from './types';

export function SectionHeading({ path, subtitle, characters }: SectionHeadingProps) {
  return (
    <div className='flex flex-col gap-3'>
      <span className='font-mono text-sm text-[#dcf700] md:text-base'>
        <DecryptedText text={path} animateOn='view' sequential speed={50} maxIterations={10} />
      </span>

      <h2 className='max-w-2xl text-xl font-semibold tracking-tight md:text-3xl'>
        <DecryptedText
          text={subtitle}
          animateOn='view'
          sequential
          speed={70}
          maxIterations={14}
          characters={characters}
        />
      </h2>
    </div>
  );
}
