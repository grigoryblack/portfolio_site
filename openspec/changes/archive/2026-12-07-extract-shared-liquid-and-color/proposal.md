# Proposal

## Why

В кодовой базе накопились точные и почти точные дубликаты нетривиальной логики.
Каждая правка водного шейдера или цветового парсера сейчас требует синхронных
изменений в нескольких файлах — уже было видно при добавлении акцентного цвета
в каплю навигации, когда toggle остался со старой копией шейдера.

Дубликаты подтверждены аудитом 2026-12-06:

- `liquid-glass-toggle` содержит собственную копию водного шейдера и физики
  капли (~550 строк в `use-liquid-toggle.ts` + полный `FRAG` в constants),
  хотя `use-liquid-glass` в navbar уже поддерживает `orientation: 'vertical'`,
  а `liquid-glass-button` и `liquid-glass-select` успешно переиспользуют его.
- `parseColor` (probe-canvas → RGB) реализован четырежды:
  `molten-metal/hooks/gl.ts`, `crystalized-ball/hooks/helpers.ts`,
  `reflective-card/hooks/gl.ts`, инлайн `toRgba` в `heatwave/hooks/use-heatwave.ts`.
- Социальные ссылки продублированы: `features/profile-card/constants.tsx`
  (SOCIAL_LINKS) и `widgets/contact-section/constants.ts` (CONTACT_LINKS)
  содержат одни и те же URL в разных форматах.

## What Changes

- `shared/lib/color.ts` — единый parseColor/toRgba на probe-canvas;
  четыре копии заменяются импортом. Поведение не меняется, API совместимое
  (вариант с fallback и вариант без).
- `shared/ui/liquid-water/` — извлечение общего ядра воды: GLSL-компаньоны
  (sdCap/smin/dropD/pillD/lens/waves/H), initGL, физика капли. Navbar, toggle,
  button, select потребляют ядро; различия (ориентация, состав униформ,
  финальная композитная часть шейдера) остаются в потребителях через
  параметризацию фрагмента.
- `shared/lib/social-links.ts` — единый источник URL профилей
  (GitHub/LinkedIn/Telegram/Instagram/email/телефоны); SOCIAL_LINKS и
  CONTACT_LINKS строятся из него.
- Регрессионные тесты на извлечённые модули до переноса потребителей.

## Capabilities

### New Capabilities

- `liquid-ui-kit`: состав shared/ui liquid-компонентов — общее водное ядро
  вместо копий шейдера и физики в каждом потребителе.

## Out of Scope

- Визуальные изменения любого компонента — рефакторинг обязан быть
  pixel-идентичным, проверка скриншотами.
- Переписывание самих шейдеров (композитная часть navbar с акцентным
  цветом капли сохраняется как есть).
- WebGL-фоновые компоненты hero (heatwave, molten-metal, crystalized-ball) —
  меняется только их импорт parseColor, не рендер.

## Risks

- GLSL-строки чувствительны к склейке: извлечение компаньонов в общий модуль
  требует проверки компиляции шейдера в браузере, а не только типов.
- Toggle отличается от navbar композитной частью шейдера — преждевременное
  объединение без параметризации сломает вертикальную раскладку.
