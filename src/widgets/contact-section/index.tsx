'use client';

import dynamic from 'next/dynamic';

const CrystalizedBall = dynamic(() => import('@/shared/components/crystalized-ball'), { ssr: false });
import { useTranslations } from 'next-intl';

import { CONTACT_LINKS } from './constants';

/** секция контактов: условия работы, список ссылок и кристаллический шар справа */
export const ContactSection = () => {
  const t = useTranslations('contact');

  return (
    <div className='mt-10 flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-16'>
      <div className='w-full max-w-xl'>
        <p className='font-mono text-sm text-[#dcf700]'>{t('terms_label')}</p>

        <p className='mt-3 text-lg font-medium leading-snug text-foreground md:text-xl'>{t('terms_text')}</p>

        <ul className='mt-10 flex flex-col'>
          {CONTACT_LINKS.map(({ key, platform, value, href, external, download }, index) => (
            <li key={key} className='border-b border-border/60 last:border-b-0'>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(download ? { download: true } : {})}
                className='group flex items-baseline gap-4 py-3 font-mono transition-colors duration-200'
              >
                <span className='text-xs text-[#dcf700]'>{String(index + 1).padStart(2, '0')}</span>

                <span className='w-16 shrink-0 text-xs text-muted-foreground md:w-28 md:text-sm'>
                  {platform}
                </span>

                <span className='min-w-0 break-all text-[13px] text-foreground transition-colors duration-200 group-hover:text-[#dcf700] md:text-base'>
                  {value}
                </span>

                <span className='ml-auto text-muted-foreground/50 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#dcf700]'>
                  {download ? '↓' : '→'}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden='true'
        className='hidden h-[380px] w-[360px] shrink-0 md:block lg:h-[480px] lg:w-[460px]'
      >
        <CrystalizedBall preset='plasma' color='#ffffff' size={0.85} interactive />
      </div>
    </div>
  );
};
