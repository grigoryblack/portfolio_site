'use client';

import { useRef } from 'react';

import { DEFAULT_FADE_CONTENT_PROPS } from './constants';
import { useFadeContent } from './hooks/useFadeContent';
import type { FadeContentProps } from './types';

export { DEFAULT_FADE_CONTENT_PROPS } from './constants';
export type { FadeContentProps } from './types';

export default function FadeContent({ children, className = '', style, ...rest }: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const defined = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined));
  const props = { ...DEFAULT_FADE_CONTENT_PROPS, ...defined } as Parameters<typeof useFadeContent>[1];

  useFadeContent(ref, props);

  return (
    <div ref={ref} className={['invisible', className].filter(Boolean).join(' ')} style={style}>
      {children}
    </div>
  );
}
