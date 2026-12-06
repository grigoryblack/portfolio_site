---
name: screenshots
description: Скриншотные и visual regression тесты на Playwright toHaveScreenshot. Использовать при изменении вёрстки, CSS/Tailwind, тем, адаптива, локализации, компонентов и проверке pixel-diff или обновлении эталонов.
---

# Скриншотные тесты

Прочитай [общие правила](../../../AGENTS.md) и
Playwright для setup, изоляции и запуска сервера.
Используй @playwright/test; отдельный визуальный SaaS не требуется.
Наличие Playwright в package.json не означает наличие baseline или готового config.
Действующий visual suite — `e2e/visual.spec.ts` (toHaveScreenshot,
`toHaveScreenshot` на диалоге фильтров и cookie-баннере). Эталоны лежат в
`e2e/visual.spec.ts-snapshots/` и коммитятся в git. `build:storybook`
проверяет только сборку каталога.

## Текущий suite и эталоны

- Детерминизм в `prepare()`: `reducedMotion: 'reduce'`, cookie consent
  предустановлен в localStorage `app.cookie-preferences`
  (`{version:2,necessary:true,analytics:false}`), скрыт `nextjs-portal`,
  обнулены animation/transition/caret. Баннер-тест намеренно не выставляет
  consent.
- Каноническая среда эталонов — образ job `test:e2e` из `.gitlab-ci.yml`
  (сейчас `mcr.microsoft.com/playwright:v1.65.1-noble`, Ubuntu amd64);
  macOS-снимки несовместимы, равно как и любой другой образ: Debian/arm64
  `portfolio-e2e` даёт иные системные шрифты и ~1% pixel-diff в CI. Снимать
  только в образе CI, на arm64-хосте — через `--platform linux/amd64`
  (в образе нет corepack, pnpm ставится через npm как в pipeline):

  ```bash
  docker run --rm --platform linux/amd64 -v "$PWD:/app" \
    -v portfolio-node-modules:/app/node_modules -w /app -e CI=1 \
    mcr.microsoft.com/playwright:v1.65.1-noble bash -c \
    "npm install --global pnpm@9.14.4 && pnpm install --frozen-lockfile \
      && pnpm exec playwright test e2e/visual.spec.ts --update-snapshots"
  ```

  `portfolio-node-modules` — именованный volume, чтобы контейнерный Linux
  node_modules не перетирал хостовый. Перед прогоном `pnpm build`
  (CI=1 поднимает `pnpm start`). После генерации — повторный прогон
  без `--update-snapshots` для верификации и просмотр каждого PNG.

- Имена эталонов включают платформу (`*-chromium-linux.png`) — в репо
  храним только Linux-эталоны из контейнера, локальные macOS-снимки
  не коммитим.

- Исключение `home-hy-390`: растеризация армянского текста в QEMU-эмуляции
  стабильно расходится с нативным amd64 CI на ~5 тысяч пикселей
  антиалиасинга (сверх допуска `maxDiffPixels`). Эталон этого теста
  НЕ переснимай в docker — бери actual из артефактов упавшего job
  `test:e2e` в CI (`playwright-output/.../home-hy-390-actual.png`) и
  коммить его. При массовой пересъёмке эталонов восстанавливай hy-версию
  из CI после прогона.

## Источник компонентов — Storybook

- Storybook (`storybook`, `@storybook/nextjs-vite`) — каталог состояний UI:
  stories `*.stories.tsx` рядом с компонентом в `src/`, dev — `pnpm storybook`
  (порт 6006), статическая сборка — `pnpm build-storybook` → `storybook-static/`
  (в .gitignore).
- Для визуальных тестов компонентов снимай story через iframe-режим
  `/iframe.html?id=<story-id>` — это изолирует компонент от обвязки Storybook.
  Страничные сценарии снимай через Playwright
  против приложения.
- Story = детерминированная фикстура: стабильные данные, без сетевых запросов,
  случайностей и текущего времени — иначе эталоны будут flaky.
- Подготовку stories ведёт Storybook-скил.
  Действующий webServer Playwright поднимает Next.js на 3000, не Storybook на 6006.
  Для iframe-снимков нужен отдельный согласованный запуск Storybook и config
  с его baseURL/readiness. Не перенаправляй весь E2E-suite на каталог компонентов.

## Детерминированная среда

- Согласуй набор страниц/компонентов и состояний: desktop/mobile,
  RU/EN/HY с длинным текстом, светлая/тёмная тема при её реализации,
  loading/empty/error/filled по изменению. Не снимай весь сайт без причины.
- Фиксируй ОС/образ CI, версию browser и Playwright, viewport, deviceScaleFactor,
  colorScheme, locale/timezone, данные, дату и seed. Эталоны macOS и Linux
  не взаимозаменяемы: используй раздельные проекты или одну каноническую среду.
- Дожидайся конкретного готового UI, document.fonts.ready и загрузки изображений;
  не waitForTimeout и не случайный sleep.
- Отключи анимации, переходы и мигающий caret способом, поддержанным версией
  Playwright. Стабилизируй случайные аватары, цены, счётчики и текущее время.
- Карты и сторонние виджеты фиксируй контролируемой fixture либо маскируй только
  динамический внешний участок. Маски не должны закрывать проверяемую вёрстку.
- Только синтетические контакты/УЗ, ни реальных телефонов, ни токенов на скриншотах.

## Assertions и эталоны

1. Для регрессии используй `await expect(page).toHaveScreenshot(...)` либо
   `await expect(locator).toHaveScreenshot(...)` для конкретного компонента.
   Обычный page.screenshot — артефакт, а не автоматический regression assertion.
2. Имена эталонов описывают экран/состояние; viewport/theme/locale/project должны
   быть различимы в имени или snapshotPathTemplate. Не допускай перезаписи эталонов
   разными workers/проектами.
3. Снимай минимальную область, выявляющую дефект; fullPage — когда важен весь layout.
   Перед screenshot добавь проверки видимости/контента, чтобы не принять пустой экран.
4. Пороги pixel diff оставляй строгими. Любой threshold/maxDiffPixels/
   maxDiffPixelRatio обоснуй реальным шумом рендера, не размером текущей ошибки.
5. Эталоны — проверяемые исходные fixtures, хранятся в git. Actual/diff/trace/
   reports — временные артефакты, не заменяют baseline и не коммитятся с секретами.
6. При падении сравни expected/actual/diff и открой изображения инструментом
   просмотра; по одному exit code нельзя заключить, что изменение корректно.
7. Без явного разрешения не обновляй и не перезаписывай baseline.
   Для нового теста создание первого эталона согласуй отдельно либо используй
   явно данное поручение добавить эталоны. После разрешения обновляй только
   конкретный тест/project, не все скриншоты проекта.
8. После одобренного обновления просмотри каждый изменённый эталон и повтори
   запуск без update-флага. Не принимай diff автоматически ради зелёного CI.

## Запуск и отчёт

Сначала найди реальный visual suite/config. После setup:
`pnpm exec playwright test <путь-к-визуальному-тесту>`.
Сейчас выделяется только workflow: не создавать тесты/PNG самовольно при вызове
для консультации и не выдумывать существующие имена проектов.

В отчёте: browser/ОС/viewport/локаль/тема, проверенные состояния,
количество сравнений, результат и пути expected/actual/diff, какие baseline
изменены и кем это одобрено. Текстовые snapshots Vitest не заменяют визуальную
проверку; функциональную работоспособность подтверждает отдельный E2E-тест.
