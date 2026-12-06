import { describe, expect, it } from 'vitest';

import en from '../../messages/en.json';
import ru from '../../messages/ru.json';

type Dict = Record<string, unknown>;

function flatten(obj: Dict, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;

    if (Array.isArray(value)) {
      return value.flatMap((item, i) =>
        item !== null && typeof item === 'object' ? flatten(item as Dict, `${path}.${i}`) : [`${path}.${i}`],
      );
    }

    if (value !== null && typeof value === 'object') return flatten(value as Dict, path);

    return [path];
  });
}

describe('паритет словарей ru/en', () => {
  const ruKeys = flatten(ru as Dict).sort();
  const enKeys = flatten(en as Dict).sort();

  it('одинаковый набор ключей в обеих локалях', () => {
    const missingInEn = ruKeys.filter((k) => !enKeys.includes(k));
    const missingInRu = enKeys.filter((k) => !ruKeys.includes(k));

    expect(missingInEn, `ключи без en-перевода: ${missingInEn.join(', ')}`).toEqual([]);
    expect(missingInRu, `ключи без ru-перевода: ${missingInRu.join(', ')}`).toEqual([]);
  });

  it('нет пустых строк-переводов', () => {
    const check = (dict: Dict, locale: string) => {
      const empty = flatten(dict).filter((path) => {
        const value = path.split('.').reduce<unknown>((acc, key) => {
          if (acc && typeof acc === 'object' && key in acc) return (acc as Dict)[key];

          if (Array.isArray(acc)) return acc[Number(key)];

          return undefined;
        }, dict);

        return typeof value === 'string' && value.trim() === '';
      });

      expect(empty, `пустые строки в ${locale}: ${empty.join(', ')}`).toEqual([]);
    };

    check(ru as Dict, 'ru');
    check(en as Dict, 'en');
  });

  it('arrays одинаковой длины в обеих локалях (roadmap, stack)', () => {
    expect((ru.roadmap.items as unknown[]).length).toBe((en.roadmap.items as unknown[]).length);
    expect((ru.roadmap.pipeline as unknown[]).length).toBe((en.roadmap.pipeline as unknown[]).length);
    expect((ru.stack.groups as unknown[]).length).toBe((en.stack.groups as unknown[]).length);
  });
});
