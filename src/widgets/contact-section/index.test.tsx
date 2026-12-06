import { describe, expect, it } from 'vitest';

import { renderWithIntl } from '@/test/render';

import { CONTACT_LINKS } from './constants';
import { ContactSection } from './index';

describe('ContactSection', () => {
  it('рендерит условия работы из словаря', () => {
    const { getByText } = renderWithIntl(<ContactSection />);

    expect(getByText('// условия просты')).toBeInTheDocument();
    expect(getByText(/Рассматриваю senior product/)).toBeInTheDocument();
  });

  it('выводит все контактные ссылки с корректными адресами', () => {
    const { container } = renderWithIntl(<ContactSection />);
    const links = [...container.querySelectorAll('a')];

    expect(links).toHaveLength(CONTACT_LINKS.length);

    const byHref = new Map(links.map((a) => [a.getAttribute('href'), a]));

    expect(byHref.get('https://t.me/Grigory_Dr')).toBeTruthy();
    expect(byHref.get('https://www.instagram.com/mask.bright/')).toBeTruthy();
    expect(byHref.get('https://www.linkedin.com/in/druzhenkovgrigory/')).toBeTruthy();
    expect(byHref.get('mailto:druzhenkovcv@gmail.com')).toBeTruthy();
    expect(byHref.get('https://github.com/grigoryblack')).toBeTruthy();
    expect(byHref.get('tel:+79127864139')).toBeTruthy();
    expect(byHref.get('tel:+37443426028')).toBeTruthy();
  });

  it('внешние ссылки открываются в новой вкладке, внутренние — нет', () => {
    const { container } = renderWithIntl(<ContactSection />);
    const tg = container.querySelector('a[href="https://t.me/Grigory_Dr"]')!;
    const mail = container.querySelector('a[href="mailto:druzhenkovcv@gmail.com"]')!;

    expect(tg).toHaveAttribute('target', '_blank');
    expect(tg).toHaveAttribute('rel', 'noreferrer');
    expect(mail).not.toHaveAttribute('target');
  });

  it('cv-ссылки скачивают обе PDF-версии', () => {
    const { container } = renderWithIntl(<ContactSection />);
    const ru = container.querySelector('a[href="/cv-ru.pdf"]')!;
    const en = container.querySelector('a[href="/cv-en.pdf"]')!;

    expect(ru).toHaveAttribute('download');
    expect(en).toHaveAttribute('download');
  });

  it('tel- и mailto-ссылки не открываются в новой вкладке и не скачиваются', () => {
    const { container } = renderWithIntl(<ContactSection />);
    const tel = container.querySelector('a[href="tel:+79127864139"]')!;

    expect(tel).not.toHaveAttribute('target');
    expect(tel).not.toHaveAttribute('download');
  });
});
