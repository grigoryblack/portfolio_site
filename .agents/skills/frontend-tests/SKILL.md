---
name: frontend-tests
description: Фронтовые unit- и component-тесты на Vitest и Testing Library. Использовать для тестирования React UI, хуков, форм, MobX stores, клиентских утилит и регрессий фронтенда; не для E2E или скриншотных baseline.
---

# Vitest для фронтенда

Прочитай [общие правила](../../../AGENTS.md) и нужные разделы
[фронтенда](../frontend/SKILL.md). Тестируй наблюдаемое поведение,
а не внутренние детали React или имена методов реализации.

## Сначала проверь инфраструктуру

- Frontend suite — проект `frontend` в `vitest.config.ts`: environment `jsdom`,
  alias `@` → `./src` (совпадает с tsconfig), setup `src/test/setup.ts`
  подключает `@testing-library/jest-dom/vitest` и cleanup после каждого теста.
- Тест-файлы `*.test.ts(x)` лежат рядом с проверяемым кодом в `src/`.
  Суффикс `*.node.test.ts` зарезервирован за backend-проектом — в frontend
  suite он исключён.
- Установлены jsdom, @testing-library/react, @testing-library/jest-dom и
  @testing-library/user-event. Coverage provider — `@vitest/coverage-v8`,
  той же версии, что Vitest; `pnpm coverage` формирует LCOV/HTML/JSON summary.
  MSW не заявлен — не импортируй его без проверки и согласованного добавления.
- Async Server Components, навигацию, hydration и реальные browser API проверяй
  Playwright, если DOM-тест не воспроизводит среду.

## Рабочий цикл

1. Воспроизведи баг минимальным падающим тестом; для новой фичи опиши сценарии.
2. Arrange → Act → Assert, независимые фикстуры, осмысленные названия поведения.
3. render/renderHook из доступной Testing Library, доступные роли/labels/text;
   test id — только если семантического локатора недостаточно.
4. Проверяй действия пользователя и результат: значение/ошибка/запрос/навигация,
   не приватный state, DOM-структуру или число вызовов хука без причины.
5. findBy*/waitFor для асинхронного результата; не sleep/setTimeout для ожиданий.
   Fake timers только для debounce/таймеров, с восстановлением после теста.
6. Для каждого теста отдельные QueryClient/MobX stores и провайдеры. Очищай
   моки, timers, localStorage и listeners; не дели изменяемое состояние тестов.
7. Mock на внешней границе: сеть/время/браузерные API. Не замокай саму
   проверяемую бизнес-логику и все дочерние компоненты ради зелёного результата.
8. Не пиши большие snapshots всего JSX. Для поведения — явные assertions,
   визуальный вид — [скриншотные тесты](../screenshots/SKILL.md).

## Обязательные кейсы по области изменения

- loading / empty / error / success, disabled и повторный submit, retry.
- Формы: обязательные поля, ошибки zod, серверная ошибка, согласие на ПДн,
  выбор/создание/редактирование сохранённого контакта без утечки чужого.
- Workspace: смена tenant не показывает старый кэш и не переиспользует чужой store.
- Локаль/валюта, границы чисел, пустые параметры; UGC выводится текстом.
- Debounce, отмена/гонка запросов, unmount — когда эти механизмы меняются.
- Регрессия бага должна падать до исправления и проходить после него.

## Запуск и результат

Узкий тест: `pnpm test:frontend -- <путь-к-файлу>`.
Затем затронутые frontend suites (`pnpm test:frontend`) и `pnpm lint:types`.
В CI этот suite гоняет job `test:frontend` (stage `tests`).
Не запускай backend/Playwright как DOM-тесты и не используй passWithNoTests,
skip/todo или ослабление assertions для сокрытия ошибки.

Отчёт: сценарии, команда, сколько тестов реально прошло/упало,
что не запускалось и почему. Coverage только при настроенном provider,
без выдуманного порога и без заявления «проверено», если тесты не обнаружены.
