<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Правила проекта portfolio_site

### Вертикальные пустые строки (воздух в коде)

Prettier это не форсирует, но **сохраняет** расставленные пустые строки — стиль поддерживается вручную/кодемодом:

- **Пустая строка перед** `if`, `for`, `while`, `switch`, `try`, `return`, если это не первый стейтмент блока.
- **Пустая строка после** группы `const/let` перед другим типом стейтмента и после блоков control-flow.
- Последовательные `const` одной логической группы идут без пропусков.
- **Пустая строка между одноуровневыми JSX-тегами** (соседние элементы и `{...}`-выражения внутри JSX), если они уже на разных строках. Инлайн-композиции на одной строке не разрываем.
- Имена файлов — **camelCase** (`useBranchedMenu.ts`, `scrollToSection.ts`), kebab-case в именах файлов запрещён.

Пример:

```ts
const next = new Set(prev);
const isOpen = !next.has(i);

if (isOpen) next.add(i);
else next.delete(i);

latest.current.onToggle?.(i, isOpen);

return next;
```

### Разделение логики по файлам

Всё разделяется по отдельным файлам — ничего не держим в одном файле вместе с компонентом:

- **Типы** — только в `types.ts` (или `hooks/types.ts` по FSD). В файле компонента типов не объявляем вообще, даже один.
- **Константы** — только в `constants.ts` (или `hooks/constants.ts`): мапы иконок, списки значений, ключи, конфиги. В файле компонента констант нет вообще, даже одной.
- **Дефолтные значения пропсов** — это тоже константы: никогда не пишем их в деструктуризации аргументов компонента (`({ size = 30 })` запрещено). Выносим в `constants.ts` как `DEFAULT_<NAME>_PROPS` и раскрываем `{ ...DEFAULT_<NAME>_PROPS, ...props }`.
- **Хуки и логика** — в отдельных файлах (`use-<name>.ts` в `hooks/`), в компоненте только их вызовы.
- Компонентный файл содержит только JSX-разметку и композицию: импорты типов из `types.ts`, констант из `constants.ts`, хуков из `hooks/`.

Пример для фичи/виджета `Feature`:

```
Feature/
  index.ts              — реэкспорт
  types.ts              — все типы
  constants.ts          — все константы
  ui/
    Feature.tsx         — только разметка и композиция
  hooks/
    use-feature.ts      — хуки и логика
```

### Типографика

- **Висячие предлоги запрещены**: в русских текстах после коротких предлогов, союзов и частиц (в, с, и, к, о, у, от, на, по, за, из, не, до, что, как, же) ставь неразрывный пробел (`\u00A0` в JSON-строках и строковых константах, `{'\u00A0'}` или `&nbsp;` в JSX), чтобы они никогда не оставались в конце строки. Проверяй новые русские тексты при написании, а не по запросу.
- Переводимые пользовательские тексты не хардкодим в разметке — только ключи messages/*.json в обеих локалях.
