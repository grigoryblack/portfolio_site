import { describe, expect, it } from 'vitest';

import { mailtoUrl, PROFILE_URLS, telUrl } from './socialLinks';

describe('social-links helpers', () => {
  it('mailto оборачивает адрес', () => {
    expect(mailtoUrl(PROFILE_URLS.email)).toBe('mailto:druzhenkovcv@gmail.com');
  });

  it('tel очищает номер от пробелов, скобок и дефисов', () => {
    expect(telUrl(PROFILE_URLS.phoneRu)).toBe('tel:+79127864139');
    expect(telUrl(PROFILE_URLS.phoneAm)).toBe('tel:+37443426028');
  });

  it('все ключевые профили заданы', () => {
    for (const key of [
      'github',
      'linkedin',
      'telegram',
      'instagram',
      'email',
      'phoneRu',
      'phoneAm',
    ] as const) {
      expect(PROFILE_URLS[key]).toBeTruthy();
    }
  });
});
