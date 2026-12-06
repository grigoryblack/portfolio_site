import { afterEach, describe, expect, it, vi } from 'vitest';

import { scrollToSection } from './scrollToSection';

describe('scrollToSection', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('скроллит к секции по индексу и обновляет hash без перезагрузки', () => {
    document.body.innerHTML = '<section id="work"></section>';
    const el = document.getElementById('work')!;
    const spy = vi.fn();

    el.scrollIntoView = spy;
    const replaceState = vi.spyOn(window.history, 'replaceState').mockImplementation(() => {});

    scrollToSection(1, { label: 'Кейсы' });

    expect(spy).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    expect(replaceState).toHaveBeenCalledWith(null, '', '#work');
  });

  it('молча выходит при неизвестном индексе', () => {
    const replaceState = vi.spyOn(window.history, 'replaceState').mockImplementation(() => {});

    expect(() => scrollToSection(99, { label: 'x' })).not.toThrow();
    expect(replaceState).not.toHaveBeenCalled();
  });

  it('молча выходит, если секции нет в документе', () => {
    const replaceState = vi.spyOn(window.history, 'replaceState').mockImplementation(() => {});

    expect(() => scrollToSection(0, { label: 'x' })).not.toThrow();
    expect(replaceState).not.toHaveBeenCalled();
  });
});
