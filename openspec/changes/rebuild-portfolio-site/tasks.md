# Tasks

## 1. Каркас приложения

- [x] 1.1 Установить next, react, react-dom, next-intl, sass (проверить совместимость версий next-intl с output:'export'; перед кодом прочитать `node_modules/next/dist/docs/`)
- [x] 1.2 Настроить next.config: `output: 'export'`, sass, next-intl plugin
- [x] 1.3 tsconfig с alias `@/` и strict mode
- [x] 1.4 `app/[locale]/layout.tsx` с `generateStaticParams` для ru/en, `generateMetadata` с hreflang
- [x] 1.5 `app/page.tsx` — клиентский редирект по `navigator.language` + noscript-ссылки (реализовано как статический `public/index.html` — быстрее и без React)
- [x] 1.6 Базовые стили: переменные, globals, подключение шрифтов из assets
- [x] 1.7 Проверка: `next build` отдаёт `out/` со страницами обеих локалей

## 2. Контент и словари

- [ ] 2.1 Переписать `messages/ru.json` по CV: hero-манифест, now, кейсы (разбить markdown-простыни на структурированные ключи), методология, стек, обо мне, контакты
- [ ] 2.2 Перевести всё в `messages/en.json` с паритетом ключей
- [ ] 2.3 `entities/case/model/cases.ts` — типизированные данные: периоды (как в CV), стек-чипы, метрики
- [ ] 2.4 Тест паритета ключей словарей ru/en
- [ ] 2.5 Вернуть i18n-моки в `src/test/setup.ts` и обновить `render.tsx` под next-intl

## 3. Блоки

- [ ] 3.1 Header: якорная навигация, переключатель языка, переключатель темы, кнопка CV per locale
- [ ] 3.2 Тема: inline-скрипт data-theme до отрисовки, переключатель, localStorage, prefers-color-scheme + тесты
- [ ] 3.3 Hero: фото, манифест с цифрами, локация UTC+4, кнопки, соцссылки
- [ ] 3.4 Now: статус «открыт к предложениям», формат, дата обновления
- [ ] 3.5 Кейсы: CaseCard — сводка (лого, период, чипы, метрики) + controlled-аккордеон деталей, 4 кейса в обратной хронологии + тесты раскрытия
- [ ] 3.6 Методология: 4 нумерованных пункта
- [ ] 3.7 Стек: 5 групп из CV
- [ ] 3.8 Обо мне: УрФУ (без военного центра)
- [ ] 3.9 Контакты: tg @G_Dru, WA @mask.bright, mail, LinkedIn, телефон + текст поиска
- [ ] 3.10 Footer: копирайт

## 4. Качество и финал

- [ ] 4.1 Unit/component-тесты блоков по ходу разработки (skills frontend-tests)
- [ ] 4.2 Скриншотные тесты: ключевые блоки × ru/en × тёмная/светлая тема, эталоны из linux-контейнера (skill screenshots)
- [ ] 4.3 SEO-проверка: lang, title/description per locale, hreflang, og-image
- [ ] 4.4 Финальный билд, проверка `out/` на статическом сервере, Lighthouse
