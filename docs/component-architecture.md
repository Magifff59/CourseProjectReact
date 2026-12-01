# Компонентна архітектура (Л 1.2, оновлено в Л 2.1 і Л 2.2)

## 1. Принципи

- Лише функціональні компоненти (JavaScript/JSX).
- Спільні UI-компоненти та більшість предметних компонентів чисті: результат залежить лише від `props`.
- Стан розміщується якомога ближче до місця використання: розгортання опису — в `StructureCard`, поля чернетки — в `TaskDraftEditor`, фільтри каталогу — в URL, вибір споруди — у контексті.
- Односпрямований потік даних: дані й обробники передаються вниз через `props`, події піднімаються вгору через колбеки.
- Композиція через `children`: `AppLayout`, `SiteHeader`, `Section`, `FormField`, `EmptyState`, `StatusBadge`; у `TasksLayout` дочірні сторінки підставляються через `Outlet`.
- Три рівні компонентів: спільні UI → каркас → предметні; над ними — сторінки (`pages/`), які відповідають маршрутам.
- Маршрутизація (Л 2.2): `react-router`, `BrowserRouter` у `main.jsx`, дерево `Routes` в `App.jsx`.

## 2. Маршрути

| Шлях | Компонент | Параметри |
|------|-----------|-----------|
| `/` | `HomePage` | — |
| `/structures` | `StructuresPage` | query: `category`, `availability` |
| `/structures/:structureId` | `StructureDetailsPage` | `useParams` → `structureId` |
| `/tasks` | `TasksLayout` → `Outlet` | — |
| `/tasks` (index) | `TasksListPage` | — |
| `/tasks/new` | `TaskCreatePage` | query: `structureId` |
| `/tasks/:taskId/edit` | `TaskEditPage` | `useParams` → `taskId` |
| `*` | `NotFoundPage` | — |

## 3. Дерево компонентів

```text
BrowserRouter                            (main.jsx)
└── App
    └── SelectedStructureProvider        (контекст вибору споруди; над <Routes>)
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
                    │   ├── index            TasksListPage → Section → TaskList → TaskCard × N
                    │   ├── "new"            TaskCreatePage → Section → TaskDraftEditor
                    │   └── ":taskId/edit"   TaskEditPage → TaskEditor → Section → TaskDraftEditor | EmptyState
                    └── "*"                  NotFoundPage
```

`TaskDraftEditor` містить стан полів чернетки й компонує `TaskDraftForm` та `TaskDraftSummary`.

## 4. Структура каталогів

```text
src/
├── components/
│   ├── ui/            PageHeading, Section, EmptyState, AppButton, LinkButton, FormField, StatusBadge
│   ├── layout/        AppLayout, SiteHeader, MainNav
│   ├── structures/    StructureList, StructureCard, StructureFilters
│   └── tasks/         TaskList, TaskCard, TaskDraftEditor, TaskDraftForm, TaskDraftSummary
├── context/           SelectedStructureContext (SelectedStructureProvider)
├── hooks/             useStructureFilters, useSelectedStructure, useDocumentTitle
├── data/              structures.js, tasks.js, appInfo.js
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
| `TaskList` (Л 2.2) | `tasks` | `Task[]` | ні (`[]`) | Задачі для відображення |
| | `structures` | `Structure[]` | ні (`[]`) | Для пошуку назви споруди за `structureId` |
| `TaskCard` (Л 2.2) | `task` | `Task` | так | `{ id, structureId, purpose, durationHours, needsHelp }` |
| | `structureName` | string \| null | ні (`null`) | Назва споруди; без неї — «Споруду не знайдено» |
| `TaskDraftEditor` (Л 2.2) | `structures` | `Structure[]` | ні (`[]`) | Варіанти для списку «Споруда» |
| | `selectedId` | string | ні (`''`) | Обрана споруда (керується сторінкою) |
| | `initialValues` | `{ purpose, durationHours, needsHelp }` | ні (порожня чернетка) | Початкові значення полів |
| | `onSelectStructure` | `(id) => void` | так | Вибір споруди (`''` — зняти) |
| | `onResetStructure` | function | ні | Скидання споруди при скиданні чернетки |
| | `onCancel` | function | ні | Кнопка «Скасувати» |
| `TaskDraftForm` | `structures` | `Structure[]` | ні (`[]`) | Варіанти для списку «Споруда» |
| | `selectedId` | string \| null | ні | Обрана споруда |
| | `values` | `{ purpose, durationHours, needsHelp }` | так | Поточна чернетка |
| | `onSelectStructure` | `(id) => void` | так | Вибір споруди зі списку |
| | `onChange` | `(name, value) => void` | так | Зміна поля чернетки |
| | `onReset` | function | так | Скидання чернетки |
| | `onCancel` (Л 2.2) | function | ні | Якщо передано — показується кнопка «Скасувати» |
| `TaskDraftSummary` | `structure` | `Structure` \| null | ні (`null`) | Обрана споруда |
| | `draft` | `{ purpose, durationHours, needsHelp }` | так | Чернетка для відображення |

## 6. Карта стану

| Дані | Вид | Де зберігається | Обґрунтування |
|------|-----|-----------------|---------------|
| `isExpanded` | локальний | `StructureCard` (`useState`) | Стосується лише однієї картки |
| `category`, `availability` | **URL** (Л 2.2) | `useSearchParams` у `useStructureFilters` | Зберігаються при оновленні сторінки й у посиланні; без дублювання в `useState` |
| `selectedId` | спільний | `SelectedStructureProvider` (Context) | Потрібен каталогу й сторінці створення задачі; зберігається між маршрутами, бо провайдер стоїть над `Routes` |
| `structureId` (сторінка створення) | **URL** + контекст | `?structureId=…`, інакше `selectedId` | Обчислюється під час рендеру; невідомий id → «не обрано» |
| `structureId` (сторінка редагування) | локальний | `useState` у `TaskEditor` | Чернетка редагування задачі; початкове значення — з даних задачі |
| `draft` (`purpose`, `durationHours`, `needsHelp`) | локальний | `TaskDraftEditor` (`useState`) | Потрібен лише формі та підсумку всередині редактора |
| `filteredStructures`, `categories` | похідний | обчислюється під час рендеру | Не дублюється в `useState`/`useEffect` |
| `selectedStructure` | похідний | `structures.find(...)` за id | Єдине джерело істини — каталог |
| `structure`, `task` на сторінках деталей/редагування | похідний | `find` за параметром `useParams` | Не зберігаються в state |

## 7. Хуки та контекст

| Елемент | Призначення |
|---------|-------------|
| `useStructureFilters(structures)` | Читає фільтри з `useSearchParams`, перевіряє значення, повертає похідні `categories` і `filteredStructures`; `setCategory`, `setAvailability`, `resetFilters` змінюють URL (з `replace`) |
| `SelectedStructureProvider` | Зберігає `selectedId`, надає `selectStructure` і `clearSelection` |
| `useSelectedStructure()` | Доступ до контексту; кидає помилку поза провайдером |
| `useDocumentTitle(title)` | `useEffect` для `document.title` з cleanup, що відновлює попередній заголовок; кожна сторінка передає свій заголовок |
| Хуки `react-router` | `useParams` (деталі, редагування), `useSearchParams` (фільтри, `structureId`), `useNavigate` («Скасувати»), `Outlet`, `NavLink`, `Link` |

## 8. Ключові рішення

- **Поділ на рівні.** Спільні компоненти не знають про Minecraft і придатні для повторного використання; предметні лише компонують їх; сторінки відповідають маршрутам.
- **Один каркас для всіх маршрутів.** `AppLayout` обгортає `Routes`, тому шапка й меню спільні; вкладений розділ `/tasks` має власний `TasksLayout` з підменю та `Outlet`.
- **Фільтри — в URL.** Окремого `useState` для фільтрів немає: адреса — єдине джерело істини, тому посилання можна копіювати, а оновлення сторінки не скидає вибір. `replace: true` не засмічує історію при кожній зміні.
- **`Link`/`NavLink` замість `<a href>`.** Перехід відбувається без перезавантаження сторінки, стан застосунку зберігається. `NavLink` додає `aria-current="page"` активному пункту.
- **`useNavigate` — для програмного переходу.** Кнопка «Скасувати» повертає до `/tasks`; прості переходи залишаються декларативними (`Link`).
- **Передача вибору в форму.** Зі сторінки деталей споруда передається query-параметром `?structureId=…` (працює після оновлення); у каталозі зберігається вибір кнопкою «Обрати» через контекст.
- **Спільний редактор.** `TaskDraftEditor` використовується і для створення, і для редагування; на сторінці редагування `key={task.id}` скидає стан при переході до іншої задачі.
- **Вузький контекст.** У контексті зберігається лише `selectedId`.
- **Демонстраційні дані задач.** `src/data/tasks.js` потрібен лише для перегляду маршрутів; у Л 3.1 його замінить колекція в провайдері.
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
- Форма має `noValidate` — власну валідацію буде додано в Л 3.1.
