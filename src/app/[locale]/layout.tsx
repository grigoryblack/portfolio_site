import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { routing } from '@/i18n/routing';
import { JsonLd } from '@/shared/components/jsonLd';
import '@/shared/styles/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    metadataBase: new URL('https://druzhenkovgrigory.ru'),
    title: t('title'),
    description: t('description'),
    keywords: t.raw('keywords') as string[],
    authors: [{ name: 'Grigory Druzhenkov', url: 'https://druzhenkovgrigory.ru' }],
    creator: 'Grigory Druzhenkov',
    category: 'technology',
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        ru: '/ru/',
        en: '/en/',
        'x-default': '/ru/',
      },
    },
    openGraph: {
      type: 'profile',
      url: `https://druzhenkovgrigory.ru/${locale}/`,
      siteName: 'Grigory Druzhenkov',
      title: t('title'),
      description: t('description'),
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: locale === 'ru' ? 'en_US' : 'ru_RU',
      firstName: 'Grigory',
      lastName: 'Druzhenkov',
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Grigory Druzhenkov — Fullstack, Frontend, AI-native developer',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} data-theme='dark'>
      <head>
        <link rel='ard' href='/ard.json' type='application/json' />
        <link rel='preload' href='/myself.webp' as='image' type='image/webp' fetchPriority='high' />
        <link
          rel='preload'
          href='/fonts/montserrat-latin-400-normal.woff2'
          as='font'
          type='font/woff2'
          crossOrigin='anonymous'
        />
        <link
          rel='preload'
          href='/fonts/montserrat-latin-500-normal.woff2'
          as='font'
          type='font/woff2'
          crossOrigin='anonymous'
        />
        <link
          rel='preload'
          href='/fonts/montserrat-latin-600-normal.woff2'
          as='font'
          type='font/woff2'
          crossOrigin='anonymous'
        />
        {locale === 'ru' && (
          <>
            <link
              rel='preload'
              href='/fonts/montserrat-cyrillic-400-normal.woff2'
              as='font'
              type='font/woff2'
              crossOrigin='anonymous'
            />
            <link
              rel='preload'
              href='/fonts/montserrat-cyrillic-500-normal.woff2'
              as='font'
              type='font/woff2'
              crossOrigin='anonymous'
            />
            <link
              rel='preload'
              href='/fonts/montserrat-cyrillic-600-normal.woff2'
              as='font'
              type='font/woff2'
              crossOrigin='anonymous'
            />
          </>
        )}
      </head>

      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <JsonLd locale={locale} />
      </body>
    </html>
  );
}
