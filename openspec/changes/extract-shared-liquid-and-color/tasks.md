# Tasks

## 1. shared/lib/color.ts

- [x] 1.1 Написать failing-тесты парсинга: hex 3/6/8, rgb/rgba, transparent, невалидный ввод → fallback (jsdom: probe-canvas недоступен — тестировать fallback-ветку и чистую hex-математику, выделенную в pure-функцию)
- [x] 1.2 Реализовать `shared/lib/color.ts`: pure parseHex + probe-canvas обёртка
- [x] 1.3 Перевести molten-metal, crystalized-ball, reflective-card, heatwave на общий модуль, удалить четыре копии
- [x] 1.4 Прогнать `npm run test:frontend`, `npx tsc --noEmit`, скриншот-проверка hero и роадмапа

## 2. shared/lib/social-links.ts

- [x] 2.1 Ввести единый список URL профилей (github, linkedin, telegram, instagram, email, phone_ru, phone_am)
- [x] 2.2 SOCIAL_LINKS (profile-card) и CONTACT_LINKS (contact-section) строятся из него; иконки и форматирование остаются в потребителях
- [x] 2.3 Обновить тест contact-section на единый источник, прогнать suite

## 3. shared/ui/liquid-water — ядро воды

- [x] 3.1 Сравнить FRAG navbar и toggle построчно, выделить общие GLSL-компаньоны (sdRB/sdCap/smin/dropD/pillD/lens/waves/H) и различающуюся композитную часть
- [x] 3.2 Извлечь компаньоны и initGL в `shared/ui/liquid-water/` с типами и константами; композитная часть остаётся параметром потребителя
- [x] 3.3 Перевести navbar на ядро без изменения пикселей (скриншот nav до/после)
- [x] 3.4 Перевести toggle на ядро (orientation не потребовался: физика поведенчески различна — общими оказались GLSL-компаньоны, initGL, типы и примитивы пружин/ряби; drag-физика и вода трека остались в потребителе)
- [x] 3.5 Проверить button и select — они уже потребляют use-liquid-glass, убедиться что переход прозрачен
- [x] 3.6 Прогнать все проверки: test:frontend, tsc, build, браузерные скриншоты nav/toggle в покое и в движении

## 4. Финализация

- [x] 4.1 Обновить openspec specs liquid-ui-kit дельтой
- [ ] 4.2 openspec validate и архивация изменения после приёмки
