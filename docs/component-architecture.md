# Компонентна архітектура (Л 1.2, оновлено в Л 2.1, Л 2.2 і Л 3.1)

## 1. Принципи

- Лише функціональні компоненти (JavaScript / JSX).
- Спільні UI-компоненти та більшість предметних компонентів чисті: результат залежить лише від `props`.
- Стан розміщується якомога ближче до місця використання: розгортання опису — в `StructureCard`, поля форми задачі — в `TaskForm`, колекція задач — у `TasksProvider` (`useReducer`), фільтри каталогу й журналу — в URL, вибір споруди — у контексті.
- Односпрямований потік даних: дані й обробники передаються вниз через `props`, події піднімаються вгору через колбеки.
- Композиція через `children`: `AppLayout`, `SiteHeader`, `Section`, `FormField`, `EmptyState`, `StatusBadge`; у `TasksLayout` дочірні сторінки підставляються через `Outlet`.
- Три рівні компонентів: спільні UI → каркас → предметні; над ними — сторінки (`pages/`), які відповідають маршрутам.
- Маршрутизація (Л 2.2): `react-router`, `BrowserRouter` у `main.jsx`, дерево `Routes` в `App.jsx`.

## 2. Маршрути

| Шлях | Компонент | Параметри |
|------|-----------|-----------|
| `/` | `HomePage` | — |
| `/structures` | `StructuresPage` |query:  `category`, `availability` |
| `/structures/:structureId` | `StructureDetailsPage` | `useParams` → `structureId` |
| `/tasks` | `TasksLayout` → `Outlet` | — |
| `/tasks` (index) | `TasksListPage` | query: `q`, `structure`, `help`, `sort` |
| `/tasks/new` | `TaskCreatePage` | query: `structureId` |
| `/tasks/:taskId/edit` | `TaskEditPage` | `useParams` → `taskId` |
| `*` | `NotFoundPage` | — |

## 3. Дерево компонентів

```text
BrowserRouter                            (main.jsx)
└── App
    └── SelectedStructureProvider        (контекст вибору споруди; над <Routes>)
        └── TasksProvider                (колекція задач, useReducer; над <Routes>)
        └── AppLayout
            ├── SiteHeader
            │   └── MainNav              (NavLink × 3, aria-current="page")
            └── <main>
                └── Routes
                    ├── "/"                  HomePage (Section × 2: статистика, посилання)
                    ├── "/structures"        StructuresPage
                    │   ├── PageHeading
                    │   └── Section → StructureFilters (URL) + StructureList
                    │       └── StructureCard × N (стан: isExpanded; AppButton × 2 + LinkButton «Деталі»)
                    ├── "/structures/:structureId"  StructureDetailsPage
                    │   └── PageHeading + Section (StatusBadge, LinkButton × 2) | EmptyState (споруду не знайдено)
                    ├── "/tasks"             TasksLayout (PageHeading + підменю NavLink × 2 + Outlet)
                    │   ├── index            TasksListPage → Section → TaskFilters (URL) + TaskList → TaskCard × N (Редагувати / Видалити)
                    │   ├── "new"            TaskCreatePage → Section → TaskForm
                    │   └── ":taskId/edit"   TaskEditPage → Section → TaskForm | EmptyState
                    └── "*"                  NotFoundPage
```

`TaskForm` містить стан полів, `touched` і спробу відправки, викликає `validateTask` під час рендеру та компонує поля з `TaskDraftSummary`. `TasksLayout` показує сповіщення (`role="status"`) над `Outlet`.

## 4. Структура каталогів

```text
src/
├── components/
│   ├── ui/            PageHeading, Section, EmptyState, AppButton, LinkButton, FormField, StatusBadge
│   ├── layout/        AppLayout, SiteHeader, MainNav
│   ├── structures/    StructureList, StructureCard, StructureFilters
│   └── tasks/         TaskList, TaskCard, TaskFilters, TaskForm, TaskDraftSummary
├── context/           SelectedStructureContext (SelectedStructureProvider)
├── hooks/             useStructureFilters, useSelectedStructure, useDocumentTitle
├── utils/             validateTask.js, taskFilters.js
├── data/              structures.js, tasks.js (початкові задачі), appInfo.js
├── pages/             HomePage, StructuresPage, StructureDetailsPage,
│                      TasksLayout, TasksListPage, TaskCreatePage, TaskEditPage, NotFoundPage
├── App.jsx
├── main.jsx
└── index.css
```

| Рівень | Призначення | Знає про предметну область? |
|--------|-------------|-----------------------------|
| `ui/` | Універсальні будівельні блоки | Ні |
| `layout/` | Каркас сторінки: шапка, меню, основна зона | Ні |
| `structures/`, `tasks/` | Відображення споруд, задач, фільтрів, чернетки | Так |
| `pages/` | Компоненти маршрутів: читають URL, збирають компоненти й дані | Так |
| `hooks/`, `context/` | Повторно використовувана логіка та спільний стан | Частково |

## 5. Контракти `props`

### Спільні UI-компоненти

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `PageHeading` | `title` | string | так | Заголовок `h1` |
| | `lead` | string | ні (`''`) | Короткий вступ під заголовком |
| `Section` | `id` | string | так | Якір секції та основа для `id` заголовка |
| | `title` | string | так | Заголовок `h2` |
| | `count` | number | ні | Кількість елементів поруч із заголовком |
| | `children` | node | так | Вміст секції |
| `EmptyState` | `title` | string | ні (`'Нічого не знайдено'`) | Текст повідомлення |
| | `children` | node | ні | Додаткові пояснення чи дії |
| `AppButton` | `children` | node | так | Підпис кнопки |
| | `type` | `'button'` \| `'submit'` | ні (`'button'`) | Тип кнопки |
| | `variant` | `'primary'` \| `'secondary'` | ні (`'primary'`) | Вигляд кнопки |
| | `disabled` | boolean | ні (`false`) | Вимкнений стан |
| | `onClick` | function | ні | Обробник натискання |
| | `...rest` | — | ні | Додаткові атрибути (`aria-expanded`, `aria-pressed`, `aria-controls`, `title`) |
| `LinkButton` (Л 2.2) | `to` | string | так | Адреса переходу (`Link`) |
| | `variant` | `'primary'` \| `'secondary'` | ні (`'primary'`) | Вигляд, як у `AppButton` |
| | `children` | node | так | Текст посилання |
| | `...rest` | — | ні | `aria-label`, `state` тощо |
| `FormField` | `id` | string | так | `id` поля; зв'язує `label` з елементом керування |
| | `label` | string | так | Підпис поля |
| | `hint` | string | ні (`''`) | Підказка з `id="<id>-hint"` |
| | `error` (Л 3.1) | string | ні (`''`) | Текст помилки з `id="<id>-error"` |
| | `required` | boolean | ні (`false`) | Показує позначку «*» |
| | `inline` | boolean | ні (`false`) | Розташування елемента перед підписом (чекбокс) |
| | `children` | node | так | Елемент керування |
| `StatusBadge` | `tone` | `'ready'` \| `'pending'` \| `'neutral'` | ні (`'neutral'`) | Колірний варіант |
| | `children` | node | так | Текст статусу |

### Каркас

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `AppLayout` | `title` | string | ні (`'Minecraft Guidence'`) | Назва в шапці |
| | `children` | node | так | Вміст основної зони (`Routes`) |
| `SiteHeader` | `title` | string | так | Назва застосунку |
| | `children` | node | ні | Навігація (слот) |
| `MainNav` (Л 2.2) | `items` | `{ to, label, end? }[]` | ні (3 пункти) | Пункти меню; `end` — точний збіг шляху (для «/») |

### Предметні компоненти

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `StructureList` | `structures` | `Structure[]` | ні (`[]`) | Масив споруд (уже відфільтрований) |
| | `selectedId` | string \| null | ні (`null`) | `id` обраної споруди |
| | `onSelect` | `(id) => void` | ні | Передається в картки |
| | `emptyTitle` | string | ні (`'Споруд поки немає'`) | Текст порожнього стану |
| `StructureCard` | `structure` | `Structure` | так | `{ id, name, category, available, description }` |
| | `isSelected` | boolean | ні (`false`) | Картка обрана: виділення, `aria-pressed`, підпис «Обрано» |
| | `onSelect` | `(id) => void` | ні | Без нього кнопка «Обрати» вимкнена |
| `StructureFilters` | `categories` | string[] | ні (`[]`) | Варіанти категорій |
| | `category` | string | так | Поточна категорія (`'all'` — усі) |
| | `availability` | `'all'` \| `'ready'` \| `'pending'` | так | Поточний фільтр готовності |
| | `onCategoryChange` | `(value) => void` | так | Зміна категорії |
| | `onAvailabilityChange` | `(value) => void` | так | Зміна готовності |
| | `onReset` | function | так | Скидання фільтрів |
| `TaskList` | `tasks` | `Task[]` | ні (`[]`) | Задачі для відображення (уже відфільтровані й відсортовані) |
| | `structures` | `Structure[]` | ні (`[]`) | Для пошуку назви споруди за `structureId` |
| | `onDelete` (Л 3.1) | `(task) => void` | ні | Передається в картки; підтвердження виконує сторінка |
| `TaskCard` | `task` | `Task` | так | `{ id, structureId, purpose, durationHours, needsHelp, createdAt }` |
| | `structureName` | string \| null | ні (`null`) | Назва споруди; без неї — «Споруду не знайдено» |
| | `onDelete` (Л 3.1) | `(task) => void` | ні | Якщо передано — показується кнопка «Видалити» |
| `TaskFilters` (Л 3.1) | `query` | string | ні (`''`) | Початковий текст пошуку (з URL) |
| | `structureId` | string | так | `'all'` або `id` споруди |
| | `help` | `'all'` \| `'yes'` \| `'no'` | так | Фільтр за напарником |
| | `sort` | `'newest'` \| `'oldest'` \| `'duration-desc'` \| `'duration-asc'` | так | Сортування |
| | `structures` | `Structure[]` | ні (`[]`) | Варіанти фільтра за спорудою |
| | `onQueryChange`, `onStructureChange`, `onHelpChange`, `onSortChange` | `(value) => void` | так | Зміна відповідного параметра |
| | `onReset` | function | так | Скидання пошуку й фільтрів |
| `TaskForm` (Л 3.1) | `structures` | `Structure[]` | ні (`[]`) | Варіанти для списку «Споруда» та для валідації |
| | `initialValues` | `{ structureId, purpose, durationHours, needsHelp }` | ні (порожня форма) | Початкові значення (редагування — дані задачі) |
| | `submitLabel` | string | ні (`'Зберегти задачу'`) | Підпис кнопки відправки |
| | `onSubmit` | `(payload) => void` | так | Викликається лише з валідним `payload` (trim, число) |
| | `onCancel` | function | ні | Якщо передано — показується кнопка «Скасувати» |
| `TaskDraftSummary` | `structure` | `Structure` \| null | ні (`null`) | Обрана споруда |
| | `draft` | `{ purpose, durationHours, needsHelp }` | так | Чернетка для відображення |

## 6. Карта стану

| Дані | Вид | Де зберігається | Обґрунтування |
|------|-----|-----------------|---------------|
| `isExpanded` | локальний | `StructureCard` (`useState`) | Стосується лише однієї картки |
| `category`, `availability` | **URL** (Л 2.2) | `useSearchParams` у `useStructureFilters` | Зберігаються при оновленні сторінки й у посиланні; без дублювання в `useState` |
| `selectedId` | спільний | `SelectedStructureProvider` (Context) | Потрібен каталогу й сторінці створення задачі; зберігається між маршрутами, бо провайдер стоїть над `Routes` |
| `initialStructureId` (сторінка створення) | **URL** + контекст | `?structureId=…`, інакше `selectedId` | Лише початкове значення форми; невідомий id → «не обрано» |
| `tasks`, `notice` | **спільний** (Л 3.1) | `TasksProvider` (`useReducer`) | Потрібні списку, формам, головній і деталям споруди; провайдер над `Routes` |
| `values`, `touched`, `submitAttempted` | локальний (Л 3.1) | `TaskForm` (`useState`) | Стосуються лише однієї форми |
| `errors` | похідний (Л 3.1) | `validateTask(values)` під час рендеру | Не зберігаються в state |
| `q`, `structure`, `help`, `sort` (журнал) | **URL** (Л 3.1) | `useSearchParams` у `useTaskFilters` | Посилання на відфільтрований список; без дублювання в `useState` |
| `searchText` | локальний (Л 3.1) | `TaskFilters` (`useState`) | Лише для миттєвого відгуку поля пошуку; фільтрація йде за URL |
| `visibleTasks` | похідний (Л 3.1) | `filterAndSortTasks(...)` під час рендеру | Не дублюється в `useState`/`useEffect` |
| `filteredStructures`, `categories` | похідний | обчислюється під час рендеру | Не дублюється в `useState`/`useEffect` |
| `selectedStructure` | похідний | `structures.find(...)` за id | Єдине джерело істини — каталог |
| `structure`, `task` на сторінках деталей/редагування | похідний | `find` за параметром `useParams` | Не зберігаються в state |

## 7. Хуки та контекст

| Елемент | Призначення |
|---------|-------------|
| `useStructureFilters(structures)` | Читає фільтри з `useSearchParams`, перевіряє значення, повертає похідні `categories` і `filteredStructures`; `setCategory`, `setAvailability`, `resetFilters` змінюють URL (з `replace`) |
| `useTaskFilters(tasks, structures)` (Л 3.1) | Читає `q`, `structure`, `help`, `sort` з URL, перевіряє значення, повертає похідні `visibleTasks`, `hasActiveFilters` і сеттери (значення за замовчуванням видаляються з URL) |
| `TasksProvider` / `useTasks()` (Л 3.1) | `useReducer(tasksReducer)`: `tasks`, `notice`, `createTask` (`crypto.randomUUID()`, `createdAt`), `updateTask`, `deleteTask`, `dismissNotice`; сповіщення зникає за 6 с (`useEffect` з очищенням таймера); хук кидає помилку поза провайдером |
| `SelectedStructureProvider` | Зберігає `selectedId`, надає `selectStructure` і `clearSelection` |
| `useSelectedStructure()` | Доступ до контексту; кидає помилку поза провайдером |
| `useDocumentTitle(title)` | `useEffect` для `document.title` з cleanup, що відновлює попередній заголовок; кожна сторінка передає свій заголовок |
| Хуки `react-router` | `useParams` (деталі, редагування), `useSearchParams` (фільтри, `structureId`), `useNavigate` («Скасувати», перехід після збереження), `Outlet`, `NavLink`, `Link` |

## 8. Ключові рішення

- **Поділ на рівні.** Спільні компоненти не знають про Minecraft і придатні для повторного використання; предметні лише компонують їх; сторінки відповідають маршрутам.
- **Один каркас для всіх маршрутів.** `AppLayout` обгортає `Routes`, тому шапка й меню спільні; вкладений розділ `/tasks` має власний `TasksLayout` з підменю та `Outlet`.
- **Фільтри — в URL.** Окремого `useState` для фільтрів немає: адреса — єдине джерело істини, тому посилання можна копіювати, а оновлення сторінки не скидає вибір. `replace: true` не засмічує історію при кожній зміні.
- **`Link`/`NavLink` замість `<a href>`.** Перехід відбувається без перезавантаження сторінки, стан застосунку зберігається. `NavLink` додає `aria-current="page"` активному пункту.
- **`useNavigate` — для програмного переходу.** Кнопка «Скасувати» повертає до `/tasks`; прості переходи залишаються декларативними (`Link`).
- **Передача вибору в форму.** Зі сторінки деталей споруда передається query-параметром `?structureId=…` (працює після оновлення); у каталозі зберігається вибір кнопкою «Обрати» через контекст.
- **Спільна форма.** `TaskForm` використовується і для створення, і для редагування (різні `initialValues`, `submitLabel`, `onSubmit`); `key` на сторінці перемонтовує форму при зміні задачі чи початкової споруди.
- **Валідація — чиста функція.** `validateTask` у `utils/` не залежить від React, повертає об'єкт помилок; помилки виводяться під час рендеру, видимість керується `touched` і `submitAttempted`.
- **Reducer + Context.** Усі зміни колекції проходять через `tasksReducer` (нові масиви й об'єкти, без мутацій); побічні дії (`randomUUID`, дата, `window.confirm`) виконуються до `dispatch`.
- **Вузький контекст.** У контексті зберігається лише `selectedId`.
- **Початкові дані задач.** `src/data/tasks.js` (`initialTasks`) — лише стартове значення провайдера; після перезавантаження сторінки зміни губляться (збереження — Л 3.2).
- **Помилкові адреси.** Невідомий шлях → `NotFoundPage` (`*`); відомий шлях із неіснуючим id → `EmptyState` із посиланням назад.

## 9. Доступність

- `FormField` пов'язує `label` з полем через `htmlFor`/`id`, підказка пов'язана через `aria-describedby`.
- Кнопка розгортання має `aria-expanded` і `aria-controls`; кнопка вибору — `aria-pressed`, а її видимий підпис змінюється на «Обрано».
- Основне меню — `<nav aria-label="Основна навігація">`, підменю журналу — `<nav aria-label="Розділ журналу задач">`; активний пункт має `aria-current="page"` (`NavLink`) і виділяється стилем.
- Посилання «Деталі» й «Редагувати» мають `aria-label` із назвою споруди, щоб однакові підписи розрізнялися скрінрідером.
- `Section` позначає регіон через `aria-labelledby`; `StructureCard`, `TaskCard` і `TaskDraftSummary` — через `aria-labelledby` заголовка.
- Панель фільтрів має `role="group"` та `aria-label`.
- `EmptyState` має `role="status"`.
- `document.title` оновлюється на кожній сторінці.
- Форма має `noValidate`; поля з помилкою мають `aria-invalid` і `aria-describedby` (підказка + помилка), при невдалій відправці фокус переходить на перше некоректне поле.
- Контейнер сповіщень `role="status"` завжди присутній у DOM, тому скрінрідер озвучує появу повідомлень про створення, оновлення й видалення.
