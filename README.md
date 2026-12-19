# FitGuide

Сайт и веб-приложение (PWA) [myfitguide.netlify.app](https://myfitguide.netlify.app).

- `landing/` — сайт (RU/EN/DE) и приложение `landing/app/`.
- `netlify/functions/unlock/unlock.js` — функция, которая по ключу после оплаты открывает гайд в приложении.

Закрытое содержимое гайдов (`netlify/functions/unlock/guides.json`), PDF и скрипты сборки в репозиторий не входят: без `guides.json` функция ключей не работает.

Фото упражнений: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (Unlicense). Схема мышц: [react-body-highlighter](https://github.com/giavinh79/react-body-highlighter) (MIT, © 2020 GV79).
