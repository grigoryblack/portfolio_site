import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
  redirect: vi.fn(),
  notFound: vi.fn(),
  permanentRedirect: vi.fn(),
}));

import { LanguageSelector } from '@/features/language-selector';
import { renderWithIntl } from '@/test/render';

import { screen } from '@testing-library/react';

describe('LanguageSelector', () => {
  it('отображает текущую локаль', () => {
    renderWithIntl(<LanguageSelector />, 'ru');

    expect(screen.getByRole('button', { name: 'Язык: RU' })).toHaveTextContent('RU');
  });
});
