import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SECTION_CONFIGS } from '../constants';
import { useActiveSection } from './useActiveSection';

/** jsdom не имеет layout: задаём секциям вертикальные позиции и эмулируем скролл */
function mountSections(tops: number[]) {
  document.body.innerHTML = SECTION_CONFIGS.map(({ value }) => `<section id="${value}"></section>`).join('');

  SECTION_CONFIGS.forEach(({ value }, i) => {
    const el = document.getElementById(value)!;

    el.getBoundingClientRect = () =>
      ({ top: tops[i] - window.scrollY, bottom: tops[i] + 800 - window.scrollY }) as DOMRect;
  });
}

function setScrollHeight(value: number) {
  Object.defineProperty(document.documentElement, 'scrollHeight', { value, configurable: true });
}

async function scrollTo(y: number) {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true, writable: true });
  // хук обновляется через requestAnimationFrame — диспатчим и ждём два кадра
  await act(async () => {
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await new Promise((resolve) => requestAnimationFrame(resolve));
  });
}

describe('useActiveSection', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    setScrollHeight(10000);
    // секции по 2000px друг под другом
    mountSections([0, 2000, 4000, 6000]);
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('в начале страницы активна первая секция', async () => {
    const { result } = renderHook(() => useActiveSection());

    await scrollTo(0);
    expect(result.current).toBe(0);
  });

  it('при скролле ко второй секции активируется она', async () => {
    const { result } = renderHook(() => useActiveSection());

    await scrollTo(2100);
    expect(result.current).toBe(1);
  });

  it('при скролле к третьей секции активируется она', async () => {
    const { result } = renderHook(() => useActiveSection());

    await scrollTo(4100);
    expect(result.current).toBe(2);
  });

  it('в самом низу страницы активна последняя секция', async () => {
    const { result } = renderHook(() => useActiveSection());

    // короткая страница: скролл почти в конец
    setScrollHeight(2400);
    await scrollTo(1600);
    expect(result.current).toBe(3);
  });

  it('не падает без секций в документе', () => {
    document.body.innerHTML = '';
    expect(() => renderHook(() => useActiveSection())).not.toThrow();
  });
});
