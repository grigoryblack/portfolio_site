import type { BranchedMenuEntry, BranchedMenuRow } from '../types';

/** разворачивает записи группы в плоские строки: заголовки подразделов и листья с глубиной */
export function flattenEntries(entries: BranchedMenuEntry[]): BranchedMenuRow[] {
  return entries.flatMap((entry): BranchedMenuRow[] => {
    if ('value' in entry) return [{ kind: 'leaf', key: entry.value, child: entry, depth: 1 }];

    return [
      { kind: 'section', key: `section:${entry.label}`, label: entry.label },
      ...entry.children.map((child): BranchedMenuRow => ({ kind: 'leaf', key: child.value, child, depth: 2 })),
    ];
  });
}

/** рекурсивная проверка, что значение есть среди записей (учитывает подразделы) */
export function hasValueDeep(entries: BranchedMenuEntry[] | undefined, value: string): boolean {
  return Boolean(
    entries?.some((entry) => ('value' in entry ? entry.value === value : hasValueDeep(entry.children, value))),
  );
}
