import type { BranchedMenuEntry, BranchedMenuRow } from '../types';

/** разворачивает записи группы в плоские строки: заголовки подразделов и листья с глубиной */
export function flattenEntries(entries: BranchedMenuEntry[]): BranchedMenuRow[] {
  return entries.flatMap((entry, ei): BranchedMenuRow[] => {
    if ('value' in entry) return [{ kind: 'leaf', key: entry.value, child: entry, depth: 1 }];

    const sectionKey = `s${ei}`;

    return [
      { kind: 'section', key: sectionKey, label: entry.label },
      ...entry.children.map(
        (child): BranchedMenuRow => ({ kind: 'leaf', key: child.value, child, depth: 2, sectionKey }),
      ),
    ];
  });
}

/** рекурсивная проверка, что значение есть среди записей (учитывает подразделы) */
export function hasValueDeep(entries: BranchedMenuEntry[] | undefined, value: string): boolean {
  return Boolean(
    entries?.some((entry) => ('value' in entry ? entry.value === value : hasValueDeep(entry.children, value))),
  );
}
