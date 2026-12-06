import type { ReactElement } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { render as rtlRender } from '@testing-library/react';

import messages from '../../messages/ru.json';

export function renderWithIntl(ui: ReactElement, locale = 'ru') {
  return rtlRender(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {ui}
    </NextIntlClientProvider>,
  );
}
