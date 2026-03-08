# Notes

[![Deploy to GitHub Pages](https://github.com/Madmaxim22/notes/actions/workflows/deploy-pages.yml/badge.svg)](https://madmaxim22.github.io/notes/)

Веб-приложение для заметок на React + TypeScript + Vite. Поддерживает создание, просмотр, редактирование и удаление заметок через REST API.

## Технологии

- **React 19** — UI
- **TypeScript** — типизация
- **Vite 7** — сборка и dev-сервер
- REST API для хранения заметок (бэкенд на Railway)

## Запуск локально

```bash
npm install
```

Создайте файл `.env` в корне проекта:

```
VITE_API_URL=https://your-api-url/notes
```

Запуск в режиме разработки:

```bash
npm run dev
```

Сборка для продакшена:

```bash
npm run build
```

Превью собранного приложения:

```bash
npm run preview
```

## Структура проекта

- `src/component/` — компоненты (NoteForm, NoteList, NoteItem)
- `src/service/api.ts` — клиент REST API для заметок
- `.github/workflows/deploy-pages.yml` — CI/CD для деплоя на GitHub Pages
