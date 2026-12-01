# Довідник ферм і споруд та журнал задач на будівництво (Minecraft)

Навчальний застосунок на React + Vite: довідник ферм і споруд зі статусом готовності майданчика та журнал задач на будівництво.

**Поточний етап:** Лабораторна робота 2.2 — клієнтська маршрутизація (`react-router`): сторінки, вкладений розділ журналу задач, сторінка 404, `NavLink` і фільтри каталогу в URL.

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

## Маршрути (Л 2.2)

| Адреса | Сторінка |
|--------|----------|
| `/` | Головна: огляд, швидка статистика, переходи до розділів |
| `/structures` | Каталог споруд; фільтри в URL: `?category=Ресурси&availability=ready` |
| `/structures/:structureId` | Деталі споруди, кнопка «Створити задачу для цієї споруди» |
| `/tasks` | Журнал задач (вкладений розділ з `Outlet`): список запланованих задач |
| `/tasks/new` | Створення задачі (жива чернетка); `?structureId=…` підставляє споруду |
| `/tasks/:taskId/edit` | Редагування задачі (чернетка з даними задачі) |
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

> Збереження задач, валідація, пошук і сортування списку задач реалізуються в Л 3.1. До цього часу журнал показує демонстраційні дані з `src/data/tasks.js`, а форма — лише живу чернетку.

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
│   │   └── tasks/                 # TaskList, TaskCard, TaskDraftEditor, TaskDraftForm, TaskDraftSummary
│   ├── context/                   # SelectedStructureContext (провайдер вибору)
│   ├── hooks/                     # useStructureFilters, useSelectedStructure, useDocumentTitle
│   ├── data/                      # structures.js, tasks.js, appInfo.js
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
