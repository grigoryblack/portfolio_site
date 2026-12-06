import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// При добавлении next-intl здесь нужен мок локализованной навигации:
// в vitest next-intl/navigation не резолвится (импортирует next/navigation),
// поэтому Link/useRouter/usePathname мокаются с сохранением префикса локали.
afterEach(() => {
  cleanup();
});

// jsdom не реализует браузерные observer'ы и WebGL, нужные liquid-компонентам
class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;
globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;
