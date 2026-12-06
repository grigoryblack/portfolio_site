import type { ReactNode } from 'react';

const Flag = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox='0 0 18 13'
    width='17'
    height='13'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.1'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <rect x='0.55' y='0.55' width='16.9' height='11.9' rx='2' />

    {children}
  </svg>
);

/* монохромные line-флаги: наследуют currentColor и живут в обеих темах */
export const LOCALE_FLAGS: Record<string, ReactNode> = {
  ru: (
    <Flag>
      <path d='M1 5.3h16M1 8.7h16' strokeWidth='1' />
    </Flag>
  ),
  en: (
    <Flag>
      <path d='M9 1v11M1 6.5h16M2.8 1.8l12.4 9.4M15.2 1.8 2.8 11.2' strokeWidth='0.9' />
    </Flag>
  ),
};
