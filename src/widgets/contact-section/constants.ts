import { mailtoUrl, PROFILE_URLS, telUrl } from '@/shared/lib/socialLinks';

import type { ContactLink } from './types';

export const CONTACT_LINKS: ContactLink[] = [
  {
    key: 'telegram',
    platform: 'telegram',
    value: '@Grigory_Dr',
    href: PROFILE_URLS.telegram,
    external: true,
  },
  {
    key: 'instagram',
    platform: 'instagram',
    value: '@mask.bright',
    href: PROFILE_URLS.instagram,
    external: true,
  },
  {
    key: 'linkedin',
    platform: 'linkedin',
    value: 'grigorydruzhenkov',
    href: PROFILE_URLS.linkedin,
    external: true,
  },
  {
    key: 'email',
    platform: 'email',
    value: PROFILE_URLS.email,
    href: mailtoUrl(PROFILE_URLS.email),
    external: false,
  },
  { key: 'github', platform: 'github', value: 'grigoryblack', href: PROFILE_URLS.github, external: true },
  {
    key: 'phone_ru',
    platform: 'phone · ru',
    value: PROFILE_URLS.phoneRu,
    href: telUrl(PROFILE_URLS.phoneRu),
    external: false,
  },
  {
    key: 'phone_am',
    platform: 'phone · am',
    value: PROFILE_URLS.phoneAm,
    href: telUrl(PROFILE_URLS.phoneAm),
    external: false,
  },
  {
    key: 'cv_ru',
    platform: 'cv · ru',
    value: 'cv-ru.pdf',
    href: '/cv-ru.pdf',
    external: false,
    download: true,
  },
  {
    key: 'cv_en',
    platform: 'cv · en',
    value: 'cv-en.pdf',
    href: '/cv-en.pdf',
    external: false,
    download: true,
  },
];
