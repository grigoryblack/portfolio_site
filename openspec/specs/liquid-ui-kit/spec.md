# liquid-ui-kit Specification

## Purpose

Состав shared/ui liquid-компонентов: общее водное ядро (GLSL-компаньоны, initGL,
физика капли) вместо копий шейдера и физики в каждом потребителе.

## Requirements

### Requirement: Переиспользование водного ядра

Все liquid-компоненты (navbar, toggle, button, select) SHALL потреблять общее
водное ядро из `shared/ui/liquid-water/`. Ни один потребитель MUST NOT
содержать собственную копию SDF/волновых GLSL-компаньонов или физики капли.
Композитная часть шейдера (цветовая схема, акценты) MAY оставаться
в потребителе и собираться с компаньонами ядра.

#### Scenario: Toggle без копии физики

- **WHEN** код liquid-glass-toggle проверяется после рефакторинга
- **THEN** `use-liquid-toggle.ts` не содержит реализации физики тел/капель/ряби — она импортируется из ядра с параметром orientation

#### Scenario: Пиксельная идентичность navbar

- **WHEN** navbar переведён на ядро
- **THEN** скриншот навигации в покое и при смене активного пункта не отличается от снимка до рефакторинга

### Requirement: Единый цветовой парсер

WebGL-компоненты (molten-metal, crystalized-ball, reflective-card, heatwave)
SHALL импортировать parseColor из `shared/lib/color.ts`. Локальных копий
probe-canvas парсинга в компонентах быть не должно.

#### Scenario: Один источник парсинга

- **WHEN** выполняется поиск по `src/`
- **THEN** probe-canvas реализация parseColor встречается только в `shared/lib/color.ts`

### Requirement: Единый источник ссылок профилей

URL соцсетей и контактов SHALL храниться в `shared/lib/social-links.ts`.
SOCIAL_LINKS hero и CONTACT_LINKS секции контактов MUST строиться из него.

#### Scenario: Синхронность hero и контактов

- **WHEN** URL профиля меняется в едином источнике
- **THEN** иконка в hero и строка в секции контактов ведут на один и тот же адрес без правки двух файлов
