import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE = 'https://druzhenkovgrigory.ru';

/** секции страницы — анкоры дают «быстрые ссылки» и jump-to в выдаче */
const SECTIONS = [
  'about',
  'work',
  'case-callibri',
  'case-simple-it',
  'case-cablewalker',
  'case-medicos',
  'stack',
  'contact',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['ru', 'en'] as const;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${BASE}/${locale}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          ru: `${BASE}/ru/`,
          en: `${BASE}/en/`,
          'x-default': `${BASE}/ru/`,
        },
      },
    });

    for (const section of SECTIONS) {
      entries.push({
        url: `${BASE}/${locale}/#${section}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: section === 'about' ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
