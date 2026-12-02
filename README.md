# Довідник ферм і споруд та журнал задач на будівництво (Minecraft)

Навчальний застосунок на React + Vite: довідник ферм і споруд зі статусом готовності майданчика та журнал задач на будівництво.

**Поточний етап:** Лабораторна робота 3.1 — форми, валідація та локальний CRUD задач (стан у пам'яті: `useReducer` + Context), пошук, фільтри й сортування журналу в URL.

## Стек

- React 19 (функціональні компоненти, JavaScript/JSX)
- React Router (`react-router`)
- Vite
- Стандартний CSS
- Oxlint
- Git

Docker не використовується: проєкт запускається локально через Node.js та npm.

## Вимоги

- Node.js (рекомендовано поточну LTS-версію)
- npm (постачається разом із Node.js)
- Git

## Локальний запуск

```bash
npm install
npm run dev
```

Після запуску застосунок доступний за адресою, яку виведе термінал (зазвичай `http://localhost:5173/`).

## Скрипти

| Команда | Призначення |
|---------|-------------|
| `npm run dev` | Режим розробки з гарячим оновленням |
| `npm run build` | Виробнича збірка в каталог `dist/` |
| `npm run preview` | Локальний перегляд зібраної версії |
| `npm run lint` | Статичний аналіз коду (Oxlint) |

## Маршрути

| Адреса | Сторінка |
|--------|----------|
| `/` | Головна: огляд, швидка статистика, переходи до розділів |
| `/structures` | Каталог споруд; фільтри в URL: `?category=Ресурси&availability=ready` |
| `/structures/:structureId` | Деталі споруди, кнопка «Створити задачу для цієї споруди» |
| `/tasks` | Журнал задач (вкладений розділ з `Outlet`): список, пошук, фільтри, сортування, видалення; параметри `?q=&structure=&help=&sort=` |
| `/tasks/new` | Створення задачі (валідація, збереження); `?structureId=…` підставляє споруду |
| `/tasks/:taskId/edit` | Редагування задачі (форма з даними задачі, збереження) |
| `*` | Сторінка 404 з посиланням на головну |

Приклади для перевірки: `/structures?availability=ready`, `/structures/str-3`, `/tasks/task-1/edit`, `/tasks/new?structureId=str-2`, `/невідома-адреса`.

## Можливості

- Л 2.1: розгортання опису в картці (`aria-expanded`), вибір споруди через `Context API` (`aria-pressed`), керована чернетка задачі та підсумок, `document.title` через `useEffect` з очищенням.
- Л 2.2:
  - `BrowserRouter` у `main.jsx`, дерево маршрутів в `App.jsx`;
  - основне меню на `NavLink` (активний пункт має `aria-current="page"`);
  - вкладений розділ `/tasks` із підменю та `Outlet`;
  - фільтри каталогу зберігаються в URL (`useSearchParams`) без дублювання в `useState`;
  - `useParams` на сторінках деталей і редагування, `useNavigate` для кнопки «Скасувати», `Link` для решти переходів;
  - сторінка 404 і повідомлення «не знайдено» для неіснуючих `structureId` / `taskId`.

- Л 3.1:
  - чиста функція валідації `src/utils/validateTask.js` (повідомлення українською, залежність «тривалість > 4 год → потрібен напарник»);
  - колекція задач у `TasksProvider` (`useReducer`): `createTask` (`crypto.randomUUID()`), `updateTask`, `deleteTask` (з `window.confirm`);
  - спільна форма `TaskForm` для створення й редагування (`noValidate`, `touched`, `aria-invalid`, `aria-describedby`);
  - сповіщення `role="status"` про створення, оновлення й видалення;
  - пошук за описом, фільтри за спорудою й напарником, сортування за датою додавання та тривалістю — у URL (`useSearchParams`).

> Задачі зберігаються лише в пам'яті: після перезавантаження сторінки повертаються початкові дані з `src/data/tasks.js`. Збереження в `localStorage` і сервісний шар — Л 3.2.

> Примітка: у вбудованих панелях перегляду (preview в редакторі) заголовок вкладки може не відображатися. Перевіряйте `document.title` у консолі браузера на `http://localhost:5173/`.

## Структура проєкту

```text
├── docs/
│   ├── project-plan.md            # план проєкту, карта маршрутів
│   └── component-architecture.md  # компоненти, props, стан, потік даних
├── src/
│   ├── components/
│   │   ├── ui/                    # PageHeading, Section, EmptyState, AppButton, LinkButton, FormField, StatusBadge
│   │   ├── layout/                # AppLayout, SiteHeader, MainNav
│   │   ├── structures/            # StructureList, StructureCard, StructureFilters
│   │   └── tasks/                 # TaskList, TaskCard, TaskFilters, TaskForm, TaskDraftSummary
│   ├── context/                   # SelectedStructureContext, TasksContext (+ tasksReducer)
│   ├── hooks/                     # useStructureFilters, useTaskFilters, useSelectedStructure, useTasks, useDocumentTitle
│   ├── utils/                     # validateTask.js, taskFilters.js
│   ├── data/                      # structures.js, tasks.js (початкові задачі), appInfo.js
│   ├── pages/                     # HomePage, StructuresPage, StructureDetailsPage,
│   │                              # TasksLayout, TasksListPage, TaskCreatePage, TaskEditPage, NotFoundPage
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Документація

- [План проєкту](docs/project-plan.md)
- [Компонентна архітектура](docs/component-architecture.md)
