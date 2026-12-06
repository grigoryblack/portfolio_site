import { renderHook } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import en from '../../../../messages/en.json';
import ru from '../../../../messages/ru.json';
import { SECTION_CONFIGS } from '../constants';
import { useNavItems } from './useNavItems';

function wrapper(locale: string, messages: typeof ru) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    );
  };
}

describe('useNavItems', () => {
  it('отдаёт пункт для каждой секции конфига', () => {
    const { result } = renderHook(() => useNavItems(), { wrapper: wrapper('ru', ru) });

    expect(result.current).toHaveLength(SECTION_CONFIGS.length);
  });

  it('локализует подписи: ru', () => {
    const { result } = renderHook(() => useNavItems(), { wrapper: wrapper('ru', ru) });

    expect(result.current.map((i) => i.label)).toEqual(['Обо мне', 'Кейсы', 'Стек', 'Контакты']);
  });

  it('локализует подписи: en', () => {
    const { result } = renderHook(() => useNavItems(), { wrapper: wrapper('en', en) });

    expect(result.current.map((i) => i.label)).toEqual(['About', 'Work', 'Stack', 'Contact']);
  });
});
