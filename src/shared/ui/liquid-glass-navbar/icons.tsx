import type * as React from 'react';

const I = (d: React.ReactNode) => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    {d}
  </svg>
);

export const NimbusIcons = {
  home: I(
    <>
      <path d='M3.5 11.2 12 4l8.5 7.2' />

      <path d='M6 9.6V20h12V9.6' />

      <path className='nv-door' d='M10 20v-5h4v5Z' />
    </>,
  ),
  globe: I(
    <>
      <circle cx='12' cy='12' r='8.5' />

      <path d='M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17' />
    </>,
  ),
  plane: I(<path d='M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13' />),
  drop: I(<path d='M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z' />),
  user: I(
    <>
      <circle cx='12' cy='8.5' r='3.8' />

      <path d='M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5' />
    </>,
  ),
};
