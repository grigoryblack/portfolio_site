import { getTranslations } from 'next-intl/server';

const BASE = 'https://druzhenkovgrigory.ru';

/**
 * структурированные данные schema.org: Person (имя, роли, навыки, соцсети),
 * WebSite и WebPage с дроблением на секции — для карточки знаний,
 * быстрых ссылок и ранжирования по имени и специализации
 */
export async function JsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  const person = {
    '@type': 'Person',
    '@id': `${BASE}/#person`,
    name: 'Grigory Druzhenkov',
    givenName: 'Grigory',
    familyName: 'Druzhenkov',
    alternateName: ['Григорий Друженьков', 'Григорий Друженков', 'Grigory Druzenkov'],
    url: `${BASE}/${locale}/`,
    image: `${BASE}/myself.jpg`,
    jobTitle: ['Fullstack Developer', 'Frontend Developer', 'AI-native Developer'],
    description: t('description'),
    email: 'mailto:druzhenkovcv@gmail.com',
    telephone: ['+7-912-786-41-39', '+374-43-426-028'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Yerevan',
      addressCountry: 'AM',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Ural Federal University (UrFU)',
    },
    nationality: { '@type': 'Country', name: 'Russia' },
    knowsLanguage: ['ru', 'en'],
    knowsAbout: [
      'Fullstack development',
      'Frontend development',
      'AI-native development',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'MarTech',
      'CRM systems',
      'Web performance',
      'WebGL',
      'Product development',
    ],
    sameAs: [
      'https://github.com/grigoryblack',
      'https://www.linkedin.com/in/druzhenkovgrigory/',
      'https://t.me/Grigory_Dr',
      'https://www.instagram.com/mask.bright/',
    ],
  };

  const sections = [
    ['about', locale === 'ru' ? 'Обо мне' : 'About'],
    ['work', locale === 'ru' ? 'Опыт работы' : 'Experience'],
    ['case-callibri', 'Callibri'],
    ['case-simple-it', 'Simple IT'],
    ['case-cablewalker', 'CableWalker'],
    ['case-medicos', 'МЕДИКОС'],
    ['stack', locale === 'ru' ? 'Стек технологий' : 'Tech stack'],
    ['contact', locale === 'ru' ? 'Контакты' : 'Contact'],
  ];

  const website = {
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: BASE,
    name: t('title'),
    author: { '@id': `${BASE}/#person` },
    inLanguage: [locale === 'ru' ? 'ru-RU' : 'en-US'],
  };

  const webpage = {
    '@type': 'ProfilePage',
    '@id': `${BASE}/${locale}/#webpage`,
    url: `${BASE}/${locale}/`,
    name: t('title'),
    description: t('description'),
    isPartOf: { '@id': `${BASE}/#website` },
    about: { '@id': `${BASE}/#person` },
    mainEntity: { '@id': `${BASE}/#person` },
    inLanguage: locale === 'ru' ? 'ru-RU' : 'en-US',
    hasPart: sections.map(([id, name]) => ({
      '@type': 'WebPageElement',
      '@id': `${BASE}/${locale}/#${id}`,
      url: `${BASE}/${locale}/#${id}`,
      name,
    })),
  };

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [person, website, webpage],
  };

  return (
    <script
      type='application/ld+json'
      // структурированные данные — не пользовательский ввод
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
