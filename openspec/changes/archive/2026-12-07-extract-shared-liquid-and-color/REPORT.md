# Отчёт о выполнении поручения (2026-12-06)

Поручение: пройтись по скиллам, отформатировать документы проекта по инструкции,
написать и прогнать тесты, найти возможности переиспользования, создать отчёт в openspec.

## 1. Скиллы

Прочитаны и применены `.agents/skills/frontend`, `frontend-tests`, `screenshots`.
Ключевые следствия для этого проекта:

- frontend-tests: инфраструктура уже соответствовала скиллу (vitest project
  `frontend`, jsdom, setup с моками observer'ов, renderWithIntl) — тесты
  написаны по его рабочему циклу (поведение, не внутренности).
- screenshots: visual suite и baseline в проекте отсутствуют (нет e2e/),
  по скиллу эталоны без согласования не создаются — использовались только
  разовые playwright-скриншоты как артефакты проверки, не regression baseline.
  Заведение visual suite — отдельное поручение (образ CI, каноническая среда).
- frontend: уклонения проекта от шаблона скилла зафиксированы ниже — они
  осознанные, а не нарушения: npm вместо pnpm, две локали вместо трёх,
  next-intl напрямую (useTranslations) вместо обёртки shared/i18n —
  обёртка в проекте отсутствует, заводить её не входило в поручение.

## 2. Форматирование

- Установлен `prettier@3.10.2` (devDependency), конфиг `.prettierrc.json`
  под фактический стиль проекта: singleQuote + jsxSingleQuote, semi,
  trailingComma all, printWidth 110; `.prettierignore` для build-артефактов.
- Отформатировано: `src/**/*.{ts,tsx,css}`, `messages/*.json`, корневые
  конфиги (`tsconfig.json` и др.), markdown в `openspec/`, `AGENTS.md`,
  `.agents/skills/**`. `prettier --check` — чисто, ноль расхождений.
- Регрессий нет: `npx tsc --noEmit` чист, `npm run build` собирает обе
  локали (SSG) успешно.

## 3. Тесты

Baseline до работы: 1 файл / 1 тест (LanguageSelector).
После: **8 файлов / 38 тестов, все зелёные** (`npm run test:frontend`).

Новые тесты:

| Файл                                         | Что покрывает                                                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `heatwave/hooks/helpers.test.ts`             | clamp, buildSettings (клампы, fallback source/палитры, NaN), placeSource для 5 источников                      |
| `crystalized-ball/hooks/helpers.test.ts`     | clamp/smooth/easeOut, wrapAngle границы, seeded детерминизм и диапазон, buildPalette тёмная/светлая темы       |
| `BottomNav/hooks/scroll-to-section.test.ts`  | скролл к секции, replaceState hash, неизвестный индекс, отсутствующая секция                                   |
| `BottomNav/hooks/use-active-section.test.ts` | scrollspy: первая/вторая/третья секция, конец страницы → последняя, отсутствие секций                          |
| `BottomNav/hooks/use-nav-items.test.tsx`     | локализация пунктов меню ru/en, полнота списка                                                                 |
| `contact-section/index.test.tsx`             | все 9 ссылок и href, external target/rel, download у CV, отсутствие download у tel/mailto                      |
| `shared/i18n-messages.test.ts`               | паритет ключей ru/en (включая вложенные массивы), отсутствие пустых строк, равная длина массивов roadmap/stack |

Найденный и исправленный баг по ходу: **CrystalizedBall падал без WebGL**
(jsdom, но также реальные браузеры с выключенным GPU) — добавлен try/catch
вокруг создания Renderer, компонент молча не рисуется. До фикса тест
contact-section не мог даже отрендериться.

Не запускалось: playwright e2e — директории `e2e/` нет, тестов нет;
visual baseline не заведён (см. скилл screenshots). `npm run coverage`
не гонялся отдельно — provider настроен, команда есть, при необходимости
запускается `npm run coverage`.

## 4. Переиспользование — находки

Подробно в `proposal.md` и `design.md` этого изменения. Кратко:

1. **liquid-glass-toggle дублирует воду navbar** (~1000 строк совпадающей
   физики и GLSL). Button и select уже переиспользуют use-liquid-glass —
   toggle может также, но нужна параметризация композитной части шейдера.
2. **parseColor × 4** (molten-metal, crystalized-ball, reflective-card,
   heatwave) — единый `shared/lib/color.ts`.
3. **URL соцсетей × 2** (SOCIAL_LINKS vs CONTACT_LINKS) — единый
   `shared/lib/social-links.ts`.

## 5. Что сделано в этом поручении дополнительно

- openspec-изменение `extract-shared-liquid-and-color` с proposal/design/tasks —
  план рефакторинга без его выполнения (визуальная идентичность — критерий
  приёмки, нужен отдельный рабочий цикл со скриншотами).

---

## Реализация (выполнено)

Все три дубля устранены, план из `tasks.md` выполнен.

### 1. shared/lib/color.ts

- Единый модуль `@/shared/lib/color`: pure `parseHex` + probe-canvas обёртка с
  семантикой fallback каждого бывшего потребителя
- Мигрированы molten-metal, crystalized-ball, reflective-card, heatwave —
  четыре копии parseColor/probe-canvas удалены

### 2. shared/lib/social-links.ts

- Единый источник URL профилей; SOCIAL_LINKS (hero) и CONTACT_LINKS
  (contact-section) строятся из него, иконки и форматирование — в потребителях
- Тест contact-section переведён на единый источник

### 3. shared/ui/liquid-water — ядро воды

Анализ показал: физика navbar (пружинная навигация) и toggle (drag + вода в
треке) поведенчески различна, поэтому извлечено общее байт-идентичное ядро:

- `glsl.ts` — VERT + общие GLSL-компаньоны: hashN, sdRB, sdCap, smin, lens,
  waves, caus (export по одному, потребитель интерполирует в исходном порядке)
- `hooks/gl.ts` — initWaterGL (контекст, шейдеры, полноэкранный треугольник,
  uniforms)
- `hooks/physics.ts` — springVelocity, ageRipples (lifetime 2.4),
  easeMouseStrength, supportsRefraction
- `types.ts` — Body, Sat, Rip

**Критерий pixel-идентичности выполнен формально**: дорефакторные шейдеры
сохранены в `golden-frags.json`, регрессионный тест
`liquid-water/hooks/glsl.test.ts` проверяет байт-идентичность собранных FRAG
navbar и toggle эталонам. Дополнительно — браузерные скриншоты: капля navbar,
вода треков RU/CV в хедере рендерятся без изменений, ошибок консоли нет.

### Проверки

- 54/54 тестов зелёные (11 файлов), включая golden pixel-identity
- `npx tsc --noEmit` — чисто
- `npm run build` — обе локали собираются
- `openspec validate extract-shared-liquid-and-color` — valid

Осталось: архивация изменения после приёмки (задача 4.2).
