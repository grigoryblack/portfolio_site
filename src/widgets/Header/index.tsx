import { useLocale, useTranslations } from 'next-intl';

import { LanguageSelector } from '@/features/language-selector';
import { LiquidButton } from '@/shared/ui/liquid-glass-button';

export const Header = () => {
  const tHeader = useTranslations('header');
  const locale = useLocale();

  return (
    <header className='sticky top-0 z-10 h-16 bg-transparent'>
      <div className='mx-auto flex h-full w-full max-w-[1400px] items-center gap-4 px-6'>
        <a href='#top' className='cursor-pointer no-underline' aria-label={tHeader('name')}>
          <picture>
          <source srcSet='/logo-horizontal.webp' type='image/webp' />

          <img src='/logo-horizontal.png' alt={tHeader('name')} width={304} height={72} decoding='async' className='h-9 w-auto' />
        </picture>
        </a>

        <div className='ml-auto flex items-center gap-3'>
          <LanguageSelector />

          <LiquidButton size={30} href={`/cv-${locale}.pdf`} download fx='pop'>
            {tHeader('cv')}
          </LiquidButton>
        </div>
      </div>
    </header>
  );
};
