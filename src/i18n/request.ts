import * as rootParams from 'next/root-params';
import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';

import en from '../../messages/en.json';
import ru from '../../messages/ru.json';
import { routing } from './routing';

// статическая мапа по локалям — динамический template-import не используем
const MESSAGES = { en, ru };

export default getRequestConfig(async ({ locale }) => {
  let resolved = locale;

  if (!resolved) {
    const paramValue = await rootParams.locale();

    if (hasLocale(routing.locales, paramValue)) {
      resolved = paramValue;
    } else {
      notFound();
    }
  }

  if (!hasLocale(routing.locales, resolved)) {
    notFound();
  }

  return {
    locale: resolved,
    messages: MESSAGES[resolved],
  };
});
