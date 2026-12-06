import { vi } from 'vitest';

export function mockMatchMedia(reduced = false) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((media: string) => ({
      matches: reduced && media === '(prefers-reduced-motion: reduce)',
      media,
      onchange: null,
      addEventListener: vi.fn<() => void>(),
      removeEventListener: vi.fn<() => void>(),
      addListener: vi.fn<() => void>(),
      removeListener: vi.fn<() => void>(),
      dispatchEvent: vi.fn<() => void>(),
    })),
  );
}
