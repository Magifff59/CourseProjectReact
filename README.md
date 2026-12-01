# Довідник ферм і споруд та журнал задач на будівництво (Minecraft)

Навчальний застосунок на React + Vite: довідник ферм і споруд зі статусом готовності майданчика та (у наступних етапах) журнал задач на будівництво.

**Поточний етап:** Лабораторна робота 2.1 — локальний і спільний стан, власні хуки, `Context API`, керована чернетка задачі, синхронізація заголовка сторінки та `document.title` з обраною спорудою.

## Стек

- React 19 (функціональні компоненти, JavaScript/JSX)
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

## Можливості (Л 2.1)

- розгортання/згортання опису споруди в картці (`aria-expanded`);
- фільтри каталогу за категорією та готовністю майданчика (хук `useStructureFilters`);
- спільний вибір споруди через `Context API` (`aria-pressed`), який підставляється у чернетку задачі; обрана картка виділяється, а її кнопка набуває підпису «Обрано»;
- керована форма-чернетка та підсумок `TaskDraftSummary` у реальному часі;
- заголовок сторінки (`h1`) і `document.title` відображають обрану споруду у форматі «<назва> — Довідник ферм і споруд Minecraft»; без вибору показується «Довідник ферм і споруд Minecraft». Це одне похідне значення `pageTitle` у `HomePage`; `document.title` синхронізується через `useEffect` з очищенням.

> Примітка: у вбудованих панелях перегляду (preview в редакторі) заголовок вкладки може не відображатися. Перевіряйте `document.title` у консолі браузера на `http://localhost:5173/`.

## Структура проєкту

```text
├── docs/
│   ├── project-plan.md            # план проєкту
│   └── component-architecture.md  # компоненти, props, потік даних
├── src/
│   ├── components/
│   │   ├── ui/                    # PageHeading, Section, EmptyState, AppButton, FormField, StatusBadge
│   │   ├── layout/                # AppLayout, SiteHeader, MainNav
│   │   ├── structures/            # StructureList, StructureCard, StructureFilters
│   │   └── tasks/                 # TaskDraftForm, TaskDraftSummary
│   ├── context/                   # SelectedStructureContext (провайдер вибору)
│   ├── hooks/                     # useStructureFilters, useSelectedStructure, useDocumentTitle
│   ├── data/                      # structures.js — локальний масив споруд
│   ├── pages/                     # HomePage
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
