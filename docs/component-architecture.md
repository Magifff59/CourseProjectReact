# Компонентна архітектура (оновлено в Л 4.1)

## 1. Принципи

- Лише функціональні компоненти (JavaScript / JSX).
- Три рівні компонентів (спільні UI → каркас → предметні), над ними — сторінки.
- Односпрямований потік даних; композиція через `children`.
- UI не знає про джерело даних: доступ лише через `tasksService`.

## 2. Дерево компонентів

```text
BrowserRouter                              (main.jsx)
└── App
    └── SelectedStructureProvider
        └── StructuresProvider
            └── TasksProvider
                └── AppLayout
                    ├── SiteHeader → MainNav
                    └── <main> → Routes
                        ├── "/"                          HomePage
                        ├── "/structures"                StructuresPage → StructureFilters + StructureList → StructureCard
                        ├── "/structures/:structureId"   StructureDetailsPage
                        ├── "/tasks"                     TasksLayout (підменю, сповіщення, Outlet)
                        │   ├── index                    TasksListPage → TaskFilters + TaskList → TaskCard
                        │   ├── "new"                    TaskCreatePage → TaskForm → TaskDraftSummary
                        │   └── ":taskId/edit"           TaskEditPage → TaskForm | EmptyState
                        └── "*"                          NotFoundPage
```

Сторінки з даними обгортають вміст у `AsyncStatus`.

## 3. Структура каталогів

```text
src/
├── components/
│   ├── ui/           PageHeading, Section, EmptyState, AppButton, LinkButton, FormField, StatusBadge, AsyncStatus
│   ├── layout/       AppLayout, SiteHeader, MainNav
│   ├── structures/   StructureList, StructureCard, StructureFilters
│   └── tasks/        TaskList, TaskCard, TaskFilters, TaskForm, TaskDraftSummary
├── context/          SelectedStructureContext, structureContextObject, StructuresContext,
│                     structuresContextObject, TasksContext, tasksContextObject, tasksReducer
├── hooks/            useAsync, useStructures, useStructureDetails, useTaskDetails, useTasks,
│                     useStructureFilters, useTaskFilters, useSelectedStructure, useDocumentTitle
├── services/         index, mockTasksService, httpTasksService, serviceError
├── utils/            validateTask, taskFilters
├── data/             structures, tasks, appInfo
└── pages/
```

## 4. Контракт сервісного шару

Усі методи повертають `Promise`; помилка — `ServiceError { message, status }`.

| Метод | Результат |
|-------|-----------|
| `getStructures({ signal })` | `Structure[]` |
| `getStructureById(id, { signal })` | `Structure` або `null` |
| `getTasks({ signal })` | `Task[]` |
| `getTaskById(id, { signal })` | `Task` або `null` |
| `createTask(values)` | створена `Task` |
| `updateTask(id, changes)` | оновлена `Task` |
| `deleteTask(id)` | без значення |

## 5. Контракти `props`

### Спільні UI

| Компонент | Пропи |
|-----------|-------|
| `PageHeading` | `title` (обов'язковий), `lead` |
| `Section` | `id`, `title`, `children` (обов'язкові), `count` |
| `EmptyState` | `title`, `children` |
| `AppButton` | `children`, `type`, `variant`, `disabled`, `onClick`, `...rest` |
| `LinkButton` | `to`, `children` (обов'язкові), `variant`, `...rest` |
| `FormField` | `id`, `label`, `children` (обов'язкові), `hint`, `error`, `required`, `inline` |
| `StatusBadge` | `tone` (`ready` / `pending` / `neutral`), `children` |
| `AsyncStatus` | `isLoading`, `children` (обов'язкові), `error`, `onRetry` (потрібен разом з `error`), `loadingText` |

### Каркас

| Компонент | Пропи |
|-----------|-------|
| `AppLayout` | `title`, `children` |
| `SiteHeader` | `title`, `children` |
| `MainNav` | `items: { to, label, end? }[]` |

### Предметні

| Компонент | Пропи |
|-----------|-------|
| `StructureList` | `structures`, `selectedId`, `onSelect`, `emptyTitle` |
| `StructureCard` | `structure` (обов'язковий), `isSelected`, `onSelect` |
| `StructureFilters` | `categories`, `category`, `availability`, `onCategoryChange`, `onAvailabilityChange`, `onReset` |
| `TaskList` | `tasks`, `structures`, `onDelete`, `deletingIds` |
| `TaskCard` | `task` (обов'язковий), `structureName`, `onDelete`, `isDeleting` |
| `TaskFilters` | `query`, `structureId`, `help`, `sort`, `structures`, обробники зміни, `onReset` |
| `TaskForm` | `structures`, `initialValues`, `submitLabel`, `onSubmit` (async, обов'язковий), `onSaved`, `onCancel` |
| `TaskDraftSummary` | `structure`, `draft` |

## 6. Карта стану

| Дані | Де зберігається |
|------|-----------------|
| `isExpanded` | `StructureCard` |
| `selectedId` | `SelectedStructureProvider` |
| каталог, `isLoading`, `error` | `StructuresProvider` |
| `tasks`, `isLoading`, `error`, `notice` | `TasksProvider` (`useReducer`) |
| деталі за id | `useAsync` на сторінці |
| `values`, `touched`, `submitAttempted`, `isSubmitting`, `submitError` | `TaskForm` |
| `deletingIds`, `deleteError` | `TasksListPage` |
| фільтри каталогу й журналу | URL |
| `errors`, відфільтровані списки | похідні дані (під час рендеру) |

## 7. Асинхронність

- **Три стани:** завантаження (`role="status"`), помилка (`role="alert"` + повтор), вміст.
- **Race conditions:** cleanup ефекту викликає `AbortController.abort()` і ставить `isCancelled`.
  Додатково `useAsync` показує результат лише для поточних `load` і номера спроби.
- **Відправка форми:** `fieldset disabled`, кнопка «Збереження...», `ref` проти подвійної відправки.
  При помилці значення не очищаються.
- **Зміна колекції:** стан оновлюється тільки після успішної відповіді сервісу.

## 8. Доступність

- `FormField` пов'язує `label` з полем; помилки — через `aria-invalid` та `aria-describedby`.
- `aria-expanded`, `aria-pressed`, `aria-current="page"`, `aria-busy` на формі під час збереження.
- Сповіщення й завантаження — `role="status"`, помилки сервісу — `role="alert"`.

## 9. Тестування та оптимізація

- **Модульні тести:** чисті функції `validateTask`, `toTaskPayload`, `filterAndSortTasks`.
- **Інтеграційні тести:** `App` у `MemoryRouter`; методи `tasksService` підмінено через `vi.spyOn`.
- **Тест хука:** `useAsync` ігнорує застарілу відповідь.
- **Оптимізація:** `useMemo` у `useTaskFilters`.
- **`React.memo` / `useCallback` для карток не застосовано:** списки малі, а мемоїзація вимагала б
  стабілізувати обробники та значення контекстів без помітного виграшу.
