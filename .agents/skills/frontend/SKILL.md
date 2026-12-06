---
name: frontend
description: Правила фронтенда проекта. Использовать при создании или изменении React-компонентов, Next.js страниц, FSD-слайсов, форм, MobX stores, клиентских запросов, SEO и UI.
---

# Разработка фронтенда

## Перед работой

Прочитай [общие правила](../../../AGENTS.md), [tech-plan](../../../docs/tech-plan.md)
и относящиеся к задаче сущности [database-plan](../../../docs/database-plan.md).
Проверь package.json, соседние компоненты и фактическую структуру src/.
До изменения Next.js-кода прочитай соответствующий guide установленной версии
в node_modules/next/dist/docs/. Если зависимости/документация недоступны,
сообщи о блокере, не подменяй новые API предположениями.

Стек: Next.js App Router, React, TypeScript strict, Tailwind, shadcn с Base UI,
TanStack Query, MobX / mobx-react-lite, react-hook-form, zod и resolvers.
Не заменяй их Zustand, другой UI-библиотекой или самописным серверным кэшем.
i18n-библиотека, карты и мониторинг — планируемые интеграции, проверь их наличие.

## Архитектура и код

1. FSD: app → pages → widgets → features → entities → shared.
   Не создавай конфликт с App Router через FSD pages.
2. Server Component по умолчанию; use client только для хуков, событий и browser API,
   граница клиента как можно ниже. Не импортируй server-only код в клиент.
3. Импорты через `@/`, без ../../. Если в файле >1 типа — types.ts;
   > 2 констант — constants.ts. Начальные состояния форм — именованные константы.
4. features/<name>/model/ — типы, константы, хуки, MobX stores;
   features/<name>/ui/ — UI; entities/<name>/api.ts — запросы.
   Все regex фронта — shared/lib/regex.ts, общие хуки — shared/lib/hooks/.
5. Компонент: state → refs → memo → callbacks → effects → handlers → early returns → JSX.
   Пустая строка между равными по весу JSX-блоками, после const перед логикой
   и перед const, если объявления не идут подряд / не в начале блока.
6. Компонент ≤150 строк, форма/кнопки/списки отдельно; небольшие функции,
   SOLID/DRY/KISS, перед новой утилитой проверь shared/.
7. Тернарники только `a = b ? c : d`, без вложенных цепочек;
   в JSX && или switch, многоветвочный рендер (≥2 веток) — switch(true).
8. useState → useReducer при ≥3 связанных полях; MobX для общего UI/workspace,
   TanStack Query для серверного состояния. Ключи запросов включают workspace,
   смена контекста не должна показывать данные предыдущего tenant.
9. React.memo для дочерних компонентов с callback-props, useCallback для их
   handlers, useMemo для производных значений — по необходимости.
10. try/catch на границах ошибок, finally для отписок, ресурсов и сброса флагов;
    error.tsx/not-found.tsx, reportError после подключения мониторинга.
11. Длинные списки виртуализировать после выбора доступной библиотеки;
    карты и галереи загружать лениво через next/dynamic с учётом версии Next.
12. i18n через useLocalization/getLocalization из shared/i18n и плоские ключи
    (пункт 19), цены через formatPrice;
    не импортируй ещё не существующие модули как готовые.
13. Формы react-hook-form + zod; клиентская валидация не заменяет серверную.
    Доступные подписи, клавиатура, focus, ошибки полей, loading/empty/error/success.
14. UGC только экранированием React, без dangerouslySetInnerHTML.
    Не отправляй телефоны, cookies и секреты в логи или Sentry.
15. SEO: generateMetadata, canonical, hreflang, OG, ISR и событийная ревалидация.
    Публичный URL Property доступен только после внутренней модерации.
16. Контакты: выбрать сохранённую форму / создать / изменить; имя, телефон
    и согласие обязательны до раскрытия номера и отправки обращения.
17. Mobile first, WCAG AA базово, alt по шаблону; фото с прогрессом и повтором загрузки.
18. Всем интерактивным элементам (ссылки, кнопки, триггеры меню и дроверов)
    явно ставь `cursor-pointer` — нативные браузерные курсоры не считаются
    достаточными.
19. Ни один видимый пользователю текст не хардкодится в компонентах: все
    строки (лейблы, aria-label, тултипы, заголовки) добавляются во все три
    словаря `localization/ru.json`, `localization/en.json`, `localization/am.json`
    одновременно. Словари плоские, без namespace-вложенности: ключ —
    camelCase с префиксом области (`navHome`, `headerMenu`).
    Переводы берутся только через проектный API shared/i18n: в компонентах —
    `const t = useLocalization()`, вне компонентов (страницы, layout'и,
    generateMetadata) — `const t = await getLocalization()`; напрямую
    `useTranslations`/`getTranslations` из next-intl не используем.
    Навигационные конфиги хранят `labelKey` с полным плоским ключом, а не текст.
    Словари подключаются статическими импортами в константу-мапу по локалям
    (`const MESSAGES = { am, en, ru }` в request.ts); динамический
    template-import вида `import(`...${locale}.json`)` не используем.
20. Компоненты пишутся единым стилем: всегда `type` для описания типов
    (не `interface`); пропсы — тип `Props` по месту объявления компонента
    (исключение — обычные функции); всегда arrow function
    `export const Name: FC<Props> = ({ ... })` с декомпозицией пропсов
    в сигнатуре.
21. Без оператора `as` — как и без `ts-ignore`/`oxlint-ignore`: типовые
    гарды (`hasLocale` и подобные), дженерики компонентов и narrowing
    решают те же задачи без потери типобезопасности.
22. Нетривиальные выражения (тернарники с narrowing, вычисляемые значения)
    выносятся в именованные константы или функции, а не пишутся инлайн
    в JSX/объектах. Условий в пропсах нет: колбэки с логикой (if, guard)
    выносятся в именованные функции выше JSX.

## Иллюстрация стиля

Это не готовый компонент: отсутствующие импорты/UI нужно реализовать и проверить.
Получатель и object_id определяются сервером по проверенной Listing;
контакт/согласие — из выбранной формы текущей сессии, не произвольного body.

```tsx
'use client';

import { memo, useCallback, useMemo, useState, useTransition } from 'react';

import type { ContactIntent, LeadContactBlockProps } from '@/features/lead-contact/model/types';
import { useSessionContact } from '@/features/lead-contact/model/use-session-contact';
import { t } from '@/i18n';
import { formatPrice } from '@/shared/lib/money';
import { PHONE_REGEX } from '@/shared/lib/regex';
import { reportError } from '@/shared/lib/sentry';

export function LeadContactBlock({ listingId, price, currency }: LeadContactBlockProps) {
  const [intent, setIntent] = useState<ContactIntent | null>(null);

  const [isPending, startTransition] = useTransition();

  const { contact } = useSessionContact();

  const displayPrice = useMemo(() => formatPrice(price, currency, 'ru'), [price, currency]);

  const fireLead = useCallback(
    (source: ContactIntent) => {
      startTransition(async () => {
        try {
          const res = await fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ listingId, source }),
          });

          if (!res.ok) throw new Error('lead failed');
        } catch (err) {
          reportError(err, { listingId, source });
        }
      });
    },
    [listingId],
  );

  // многоветвочный рендер — switch(true), не цепочка if-return
  switch (true) {
    case isPending:
      return <Spinner />;

    case intent !== null:
      return <LeadContactForm intent={intent} onDone={fireLead} />;

    default:
      return (
        <section aria-label={t('listing.contact')}>
          <p className='price'>{displayPrice}</p>

          <button onClick={() => setIntent('phone_reveal')}>{t('listing.show_phone')}</button>

          <button onClick={() => setIntent('whatsapp')}>{t('listing.write_whatsapp')}</button>
        </section>
      );
  }
}
```

## Проверка результата

Используй [Vitest фронта](../frontend-tests/SKILL.md) для логики/UI,
Playwright для браузерных сценариев,
[скриншотные тесты](../screenshots/SKILL.md) при визуальных изменениях.
Для состояний UI-компонентов используй Storybook;
при изменении контракта компонента обнови затронутые stories и проверь
`pnpm build-storybook`. Сборка каталога не заменяет тесты поведения и pixel-diff.
Запусти релевантные проверки, перечисли изменённые компоненты и непроверенные сценарии.
Не считай иллюстрацию выше исполняемым тестом или существующей фичей.
