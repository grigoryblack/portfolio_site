import { Mail, Send } from 'lucide-react';

/** единый источник URL профилей и контактов — hero и секция контактов строятся из него */

export const PROFILE_URLS = {
  github: 'https://github.com/grigoryblack',
  linkedin: 'https://www.linkedin.com/in/grigorydruzhenkov/',
  telegram: 'https://t.me/Grigory_Dr',
  instagram: 'https://www.instagram.com/mask.bright/',
  email: 'druzhenkovcv@gmail.com',
  phoneRu: '+7 (912) 786-41-39',
  phoneAm: '+374 43 426 028',
} as const;

export const mailtoUrl = (email: string) => `mailto:${email}`;
export const telUrl = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

import type { ComponentType } from 'react';

export type SocialIcon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

export type SocialLink = { label: string; href: string; icon: SocialIcon };

/* brand-иконки удалены из новых версий lucide — рисуем инлайн */
const GithubIcon: SocialIcon = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='currentColor'
    className={className}
    aria-hidden='true'
  >
    <path d='M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.15c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
  </svg>
);

const InstagramIcon: SocialIcon = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    className={className}
    aria-hidden='true'
  >
    <rect width='20' height='20' x='2' y='2' rx='5' ry='5' />

    <path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' />

    <line x1='17.5' x2='17.51' y1='6.5' y2='6.5' />
  </svg>
);

const LinkedinIcon: SocialIcon = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='currentColor'
    className={className}
    aria-hidden='true'
  >
    <path d='M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z' />
  </svg>
);

/** ссылки на соцсети с иконками — hero собирает из единого источника */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: PROFILE_URLS.github, icon: GithubIcon },
  { label: 'LinkedIn', href: PROFILE_URLS.linkedin, icon: LinkedinIcon },
  { label: 'Telegram', href: PROFILE_URLS.telegram, icon: Send },
  { label: 'Instagram', href: PROFILE_URLS.instagram, icon: InstagramIcon },
  { label: 'Email', href: mailtoUrl(PROFILE_URLS.email), icon: Mail },
];
