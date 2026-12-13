# Nova auto — демонстрационный сайт

Вымышленная студия тонировки и защитных плёнок. Пример работы студии Kovagor для портфолио. Компания, адрес, телефон, рейтинг и отзывы придуманы.

Статический сайт на Next.js 16 (`output: 'export'`), Tailwind 4, Motion, GSAP, Lenis.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # статическая сборка в out/
npm run placeholders # список заглушек [ … ] в тексте
```

## Что внутри
- Главная: hero, примерка тонировки, «Лампа» (сравнение плёнок), калькулятор защитной плёнки, сцена «Как проходит» на GSAP, «до и после», отзывы, запись.
- Страницы: `/tonirovka`, `/zashchitnaya-plenka`, `/atermalnaya-plenka`, `/polirovka-i-keramika`, `/himchistka`, `/ceny`, `/kak-zaekhat`, `/privacy`, `/styleguide`.
- `content/` — тексты, цены, отзывы, контакты. Название, адрес и телефон меняются в `content/site.ts`.
- `scripts/` — скриншоты Playwright (`shots.mjs`), автотест интерактивов (`interact.mjs`), сцена с pin (`scene.mjs`).
- `DECISIONS.md` — технические решения.

Сайт закрыт от индексации: `noindex`, `robots.txt` с `Disallow: /`.

## Деплой
Cloudflare Pages: build command `npm run build`, output `out`. Запасной вариант — GitHub Pages: `NEXT_PUBLIC_BASE_PATH=/<имя-репозитория> npm run build`, папку `out` публиковать через `actions/upload-pages-artifact`. Для OG-картинки задать `NEXT_PUBLIC_SITE_URL`.
