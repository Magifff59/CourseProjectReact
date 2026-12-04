# Довідник ферм і споруд та журнал задач на будівництво (Minecraft)

Навчальний застосунок на React + Vite: довідник ферм і споруд та журнал задач на будівництво.

**Поточний етап:** Лабораторна робота 4.1 — тестування, оптимізація та підготовка до випуску.

## Стек

React 19 (JavaScript/JSX), React Router (`react-router`), Vite, стандартний CSS, Oxlint, Git.
Docker не використовується: проєкт запускається локально через Node.js та npm.

## Локальний запуск

```bash
npm install
npm run dev
```

Застосунок доступний за адресою з термінала (зазвичай `http://localhost:5173/`).

| Команда | Призначення |
|---------|-------------|
| `npm run dev` | Режим розробки |
| `npm run build` | Виробнича збірка в `dist/` |
| `npm run preview` | Перегляд зібраної версії |
| `npm run lint` | Статичний аналіз (Oxlint) |
| `npm test` | Одноразовий запуск тестів (Vitest) |
| `npm run test:watch` | Тести в режимі спостереження |

## Тестування

Vitest + React Testing Library + jsdom; конфігурація — `vitest.config.js`. Реальна мережа,
`localStorage` і затримки не використовуються: методи `tasksService` підміняються через `vi.spyOn`.

| Файл | Що перевіряється |
|------|------------------|
| `src/utils/validateTask.test.js` | Правила валідації та залежність тривалості й напарника |
| `src/utils/taskFilters.test.js` | Пошук, фільтри, сортування |
| `src/test/TaskForm.test.jsx` | Помилки форми, створення, блокування кнопки, помилка сервісу |
| `src/test/asyncStates.test.jsx` | Завантаження, помилка й повтор, застаріла відповідь |
| `src/test/routing.test.jsx` | Сторінка 404 і повернення на головну |

## Перевірка збірки

```bash
npm run build
npm run preview
```

Адреса preview — з термінала (зазвичай `http://localhost:4173/`).

## Джерело даних

Файл `.env` (зразок — `.env.example`):

| Змінна | Значення |
|--------|----------|
| `VITE_DATA_SOURCE` | `mock` (за замовчуванням) або `http` |
| `VITE_API_URL` | Адреса REST API для режиму `http` |

Після зміни `.env` потрібно перезапустити `npm run dev`. Власного backend у проєкті немає:
режим `http` потребує зовнішнього API з маршрутами `GET /structures`, `GET /structures/:id`,
`GET|POST /tasks`, `GET|PATCH|DELETE /tasks/:id` і дозволеним CORS.

## Перевірка помилок (режим mock)

- Помилка збереження: додати `#fail` в опис задачі.
- Помилка всіх запитів: у консолі браузера `localStorage.setItem('minecraft-guide:simulate-error', '1')`, оновити сторінку.
  Вимкнення: `localStorage.removeItem('minecraft-guide:simulate-error')`, потім «Спробувати ще раз».
- Повернення демонстраційних даних: `localStorage.removeItem('minecraft-guide:tasks')`, оновити сторінку.
- Пошкоджені дані замінюються демонстраційними, копія лишається в `minecraft-guide:tasks-broken`.

## Маршрути

| Адреса | Сторінка |
|--------|----------|
| `/` | Огляд і статистика |
| `/structures` | Каталог; `?category=…&availability=…` |
| `/structures/:structureId` | Деталі споруди |
| `/tasks` | Журнал задач; `?q=&structure=&help=&sort=` |
| `/tasks/new` | Створення задачі; `?structureId=…` |
| `/tasks/:taskId/edit` | Редагування задачі |
| `*` | Сторінка 404 |

## Можливості

- Вибір споруди через Context API, жива чернетка задачі, `document.title`.
- Клієнтська маршрутизація, фільтри в URL.
- Валідація форми, створення, редагування та видалення задач із підтвердженням.
- Сервісний шар: mock (`localStorage`, затримка 500 мс) та HTTP-адаптер.
- Автоматизовані тести та мемоїзація фільтрації журналу.
- Стани завантаження, помилки й повтору; блокування повторної відправки; захист від застарілих відповідей.

## Структура проєкту

```text
├── docs/                 # project-plan.md, component-architecture.md
├── src/
│   ├── components/       # ui/, layout/, structures/, tasks/
│   ├── context/          # SelectedStructure, Structures, Tasks (+ reducer, об'єкти контекстів)
│   ├── hooks/
│   ├── services/         # index, mockTasksService, httpTasksService, serviceError
│   ├── utils/            # validateTask, taskFilters
│   ├── data/             # structures, tasks (початкові), appInfo
│   ├── pages/
│   ├── test/             # setup, renderApp, компонентні тести
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env, .env.example
├── index.html
├── vite.config.js
├── vitest.config.js
└── package.json
```

## Документація

- [План проєкту](docs/project-plan.md)
- [Компонентна архітектура](docs/component-architecture.md)
