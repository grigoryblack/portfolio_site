import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE = 'https://druzhenkovgrigory.ru';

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
  }

  return entries;
}
