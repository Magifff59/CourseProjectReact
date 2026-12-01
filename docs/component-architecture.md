# Компонентна архітектура (Л 1.2, оновлено в Л 2.1)

## 1. Принципи

- Лише функціональні компоненти (JavaScript/JSX), без роутера на цьому етапі.
- Спільні UI-компоненти та більшість предметних компонентів чисті: результат залежить лише від `props`.
- Стан розміщується якомога ближче до місця використання: розгортання опису — в `StructureCard`, чернетка й фільтри — в `HomePage`, вибір споруди — у контексті.
- Односпрямований потік даних: дані й обробники передаються вниз через `props`, події піднімаються вгору через колбеки.
- Композиція через `children`: `AppLayout`, `SiteHeader`, `Section`, `FormField`, `EmptyState`, `StatusBadge`.
- Три рівні компонентів: спільні UI → каркас → предметні.

## 2. Дерево компонентів

```text
App
└── SelectedStructureProvider            (контекст вибору споруди)
    └── AppLayout
        ├── SiteHeader
        │   └── MainNav
        └── <main>
            └── HomePage                 (стан: фільтри, чернетка; похідні: selectedStructure, pageTitle; хуки)
                ├── PageHeading          (title = pageTitle)
                ├── Section (#structures)
                │   ├── StructureFilters
                │   │   └── FormField × 2 + AppButton
                │   └── StructureList
                │       ├── EmptyState            (коли список порожній)
                │       └── StructureCard × N     (стан: isExpanded)
                │           ├── StatusBadge
                │           └── AppButton × 2     (розгорнути / обрати → «Обрано»)
                └── Section (#task-form)
                    ├── TaskDraftForm
                    │   ├── FormField × 4
                    │   └── AppButton × 2
                    └── TaskDraftSummary
```

## 3. Структура каталогів

```text
src/
├── components/
│   ├── ui/            PageHeading, Section, EmptyState, AppButton, FormField, StatusBadge
│   ├── layout/        AppLayout, SiteHeader, MainNav
│   ├── structures/    StructureList, StructureCard, StructureFilters
│   └── tasks/         TaskDraftForm, TaskDraftSummary
├── context/           SelectedStructureContext (SelectedStructureProvider)
├── hooks/             useStructureFilters, useSelectedStructure, useDocumentTitle
├── data/              structures.js
├── pages/             HomePage
├── App.jsx
├── main.jsx
└── index.css
```

| Рівень | Призначення | Знає про предметну область? |
|--------|-------------|-----------------------------|
| `ui/` | Універсальні будівельні блоки | Ні |
| `layout/` | Каркас сторінки: шапка, меню, основна зона | Ні |
| `structures/`, `tasks/` | Відображення споруд, фільтрів, чернетки | Так |
| `hooks/`, `context/` | Повторно використовувана логіка та спільний стан | Частково |

## 4. Контракти `props`

### Спільні UI-компоненти

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `PageHeading` | `title` | string | так | Заголовок `h1` (у `HomePage` — `pageTitle`: «<назва обраної споруди> — Довідник ферм і споруд Minecraft» або лише назва застосунку) |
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
| | `children` | node | так | Вміст основної зони |
| `SiteHeader` | `title` | string | так | Назва застосунку |
| | `children` | node | ні | Навігація (слот) |
| `MainNav` | `items` | `{ href, label }[]` | ні (два пункти) | Пункти меню (якорі до секцій) |

### Предметні компоненти

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `StructureList` | `structures` | `Structure[]` | ні (`[]`) | Масив споруд (уже відфільтрований) |
| | `selectedId` | string \| null | ні (`null`) | `id` обраної споруди |
| | `onSelect` | `(id) => void` | ні | Передається в картки |
| | `emptyTitle` | string | ні (`'Споруд поки немає'`) | Текст порожнього стану |
| `StructureCard` | `structure` | `Structure` | так | `{ id, name, category, available, description }` |
| | `isSelected` | boolean | ні (`false`) | Картка обрана: виділення, `aria-pressed`, підпис кнопки «Обрано» замість «Обрати» |
| | `onSelect` | `(id) => void` | ні | Без нього кнопка «Обрати» вимкнена |
| `StructureFilters` | `categories` | string[] | ні (`[]`) | Варіанти категорій |
| | `category` | string | так | Поточна категорія (`'all'` — усі) |
| | `availability` | `'all'` \| `'ready'` \| `'pending'` | так | Поточний фільтр готовності |
| | `onCategoryChange` | `(value) => void` | так | Зміна категорії |
| | `onAvailabilityChange` | `(value) => void` | так | Зміна готовності |
| | `onReset` | function | так | Скидання фільтрів |
| `TaskDraftForm` | `structures` | `Structure[]` | ні (`[]`) | Варіанти для списку «Споруда» |
| | `selectedId` | string \| null | ні | Обрана споруда (зі спільного контексту) |
| | `values` | `{ purpose, durationHours, needsHelp }` | так | Поточна чернетка |
| | `onSelectStructure` | `(id) => void` | так | Вибір споруди зі списку (`''` — зняти) |
| | `onChange` | `(name, value) => void` | так | Зміна поля чернетки |
| | `onReset` | function | так | Скидання чернетки |
| `TaskDraftSummary` | `structure` | `Structure` \| null | ні (`null`) | Обрана споруда |
| | `draft` | `{ purpose, durationHours, needsHelp }` | так | Чернетка для відображення |

## 5. Карта стану (Л 2.1)

| Дані | Вид | Де зберігається | Обґрунтування |
|------|-----|-----------------|---------------|
| `isExpanded` | локальний | `StructureCard` (`useState`) | Стосується лише однієї картки |
| `category`, `availability` | піднятий | `useStructureFilters` у `HomePage` | Потрібні панелі фільтрів і списку |
| `selectedId` | спільний | `SelectedStructureProvider` (Context) | Потрібен каталогу, формі, підсумку, заголовку сторінки й вкладки |
| `draft` | піднятий | `HomePage` (`useState`) | Потрібен формі та підсумку |
| `filteredStructures`, `categories` | похідний | обчислюється під час рендеру | Не дублюється в `useState`/`useEffect` |
| `selectedStructure` | похідний | `structures.find(...)` за `selectedId` | Єдине джерело істини — каталог |
| `pageTitle` | похідний | обчислюється в `HomePage` з `selectedStructure` | Один рядок для `h1` і `document.title`; не зберігається в state |

## 6. Хуки та контекст

| Елемент | Призначення |
|---------|-------------|
| `useStructureFilters(structures)` | Стан фільтрів, похідні `categories` і `filteredStructures`, скидання |
| `SelectedStructureProvider` | Зберігає `selectedId`, надає `selectStructure` і `clearSelection` |
| `useSelectedStructure()` | Доступ до контексту; кидає помилку поза провайдером |
| `useDocumentTitle(title)` | `useEffect` для `document.title` з cleanup, що відновлює попередній заголовок; у `HomePage` отримує `pageTitle` |

## 7. Ключові рішення

- **Поділ на рівні.** Спільні компоненти не знають про Minecraft і придатні для повторного використання; предметні лише компонують їх.
- **Усунення дублювання.** Бейдж статусу, кнопки, секції та поля форми винесено в окремі компоненти замість повторення розмітки.
- **`key = structure.id`.** Ключ списку стабільний і не залежить від порядку елементів.
- **Керована форма.** Поля використовують `value`/`checked` + `onChange`; стан тримає `HomePage`, форма лише відображає `values`. Оновлення чернетки — функціональне, з новим об'єктом (`{ ...previous, [name]: value }`).
- **Вузький контекст.** У контексті зберігається лише `selectedId`, а не весь стан застосунку.
- **Один похідний `pageTitle`.** Заголовок `h1` і `document.title` обчислюються з одного рядка під час рендеру, тому не можуть розійтися; окремого `useState`/`useEffect` для `h1` немає. `useEffect` потрібен лише для зовнішньої системи — `document.title`.
- **Навігація без роутера.** `MainNav` веде якорями до секцій сторінки; у Л 2.2 її буде замінено на `NavLink`.
- **Prop drilling.** Дані передаються на 2 рівні (`HomePage` → `StructureList` → `StructureCard`); для такої глибини додаткові механізми не потрібні, а контекст використано лише для справді спільного вибору.

## 8. Доступність

- `FormField` пов'язує `label` з полем через `htmlFor`/`id`, підказка пов'язана через `aria-describedby`.
- Кнопка розгортання має `aria-expanded` і `aria-controls`; кнопка вибору — `aria-pressed`, а її видимий підпис змінюється на «Обрано» (стан не передається лише кольором).
- `Section` позначає регіон через `aria-labelledby`; `StructureCard` і `TaskDraftSummary` — через `aria-labelledby` заголовка.
- Панель фільтрів має `role="group"` та `aria-label`.
- `EmptyState` має `role="status"`.
- Меню обгорнуто в `<nav aria-label="Основна навігація">`.
- Форма має `noValidate` — власну валідацію буде додано в Л 3.1.
