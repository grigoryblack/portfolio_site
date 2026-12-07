import { useTranslations } from 'next-intl';

export const Footer = () => {
  const t = useTranslations('footer');

  return (
    <footer className='border-t border-border py-8 text-muted-foreground'>
      <div className='mx-auto flex max-w-[1400px] flex-col items-center gap-2 px-6 md:flex-row md:justify-between'>
        <span className='font-mono text-sm'>{t('copyright')}</span>

        <a
          href='https://github.com/grigoryblack/portfolio_site'
          target='_blank'
          rel='noreferrer'
          className='font-mono text-sm transition-colors duration-200 hover:text-[#dcf700]'
        >
          {t('source')} ↗
        </a>
      </div>
    </footer>
  );
};
