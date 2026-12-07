'use client';

import { useLocale, useTranslations } from 'next-intl';

import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { LiquidSelect } from '@/shared/ui/liquid-glass-select';
import { LOCALE_FLAGS } from '../constants';

export const LanguageSelector = () => {
  const t = useTranslations('header');
  const locale = useLocale();

  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (next: string) => {
    if (!next || next === locale) return;

    // клиентская навигация без перезагрузки: страницы обеих локалей пререндерены,
    // роутер подменяет RSC-пayload на лету; хэш сохраняет позицию у блока
    router.replace(`${pathname}${window.location.hash}`, { locale: next, scroll: false });
  };

  return (
    <LiquidSelect
      size={30}
      ariaLabel={`${t('language')}: ${locale.toUpperCase()}`}
      value={locale}
      options={routing.locales.map((item) => ({
        value: item,
        label: t(`locale_${item}`),
        icon: LOCALE_FLAGS[item],
      }))}
      onChange={handleChange}
    />
  );
};
