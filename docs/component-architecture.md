# Компонентна архітектура (Л 1.2)

## 1. Принципи

- Лише функціональні компоненти (JavaScript/JSX), без стану, ефектів і роутера на цьому етапі.
- Компоненти чисті: результат залежить тільки від `props`.
- Односпрямований потік даних: дані читаються на сторінці (`HomePage`) і передаються вниз через `props`.
- Композиція через `children`: `AppLayout`, `SiteHeader`, `Section`, `FormField`, `EmptyState`, `StatusBadge`.
- Три рівні компонентів: спільні UI → каркас → предметні.

## 2. Дерево компонентів

```text
App
└── AppLayout
    ├── SiteHeader
    │   └── MainNav
    └── <main>
        └── HomePage
            ├── PageHeading
            ├── Section (#structures)
            │   └── StructureList
            │       ├── EmptyState            (коли список порожній)
            │       └── StructureCard × N
            │           ├── StatusBadge
            │           └── AppButton
            └── Section (#task-form)
                └── TaskFormPreview
                    ├── FormField × 4
                    └── AppButton
```

## 3. Структура каталогів

```text
src/
├── components/
│   ├── ui/            PageHeading, Section, EmptyState, AppButton, FormField, StatusBadge
│   ├── layout/        AppLayout, SiteHeader, MainNav
│   ├── structures/    StructureList, StructureCard
│   └── tasks/         TaskFormPreview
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
| `structures/`, `tasks/` | Відображення споруд і форми задачі | Так |

## 4. Контракти `props`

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
| | `...rest` | — | ні | Додаткові атрибути (`aria-*`, `title`) |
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
| `AppLayout` | `title` | string | ні (`'Minecraft Builder'`) | Назва в шапці |
| | `children` | node | так | Вміст основної зони |
| `SiteHeader` | `title` | string | так | Назва застосунку |
| | `children` | node | ні | Навігація (слот) |
| `MainNav` | `items` | `{ href, label }[]` | ні (два пункти) | Пункти меню (якорі до секцій) |

### Предметні компоненти

| Компонент | Проп | Тип | Обов'язковий | Призначення |
|-----------|------|-----|--------------|-------------|
| `StructureList` | `structures` | `Structure[]` | ні (`[]`) | Масив споруд |
| | `onSelect` | `(id) => void` | ні | Передається в картки |
| `StructureCard` | `structure` | `Structure` | так | `{ id, name, category, available, description }` |
| | `onSelect` | `(id) => void` | ні | Без нього кнопка «Обрати» вимкнена |
| `TaskFormPreview` | `structures` | `Structure[]` | ні (`[]`) | Варіанти для списку «Споруда» |

## 5. Ключові рішення

- **Поділ на рівні.** Спільні компоненти не знають про Minecraft і придатні для повторного використання; предметні лише компонують їх.
- **Усунення дублювання.** Бейдж статусу, кнопки, секції та поля форми винесено в окремі компоненти замість повторення розмітки.
- **`key = structure.id`.** Ключ списку стабільний і не залежить від порядку елементів.
- **Макет форми.** Поля використовують `defaultValue` та `readOnly` (`disabled` для `select` і чекбокса), оскільки значеннями керує не React-стан, а розмітка; керовані поля з'являться в Л 2.1.
- **Навігація без роутера.** `MainNav` веде якорями до секцій сторінки; у Л 2.2 її буде замінено на `NavLink`.
- **Prop drilling.** Дані передаються на 2 рівні (`HomePage` → `StructureList` → `StructureCard`); для такої глибини додаткові механізми не потрібні.

## 6. Доступність

- `FormField` пов'язує `label` з полем через `htmlFor`/`id`, підказка пов'язана через `aria-describedby`.
- `Section` позначає регіон через `aria-labelledby`; `StructureCard` — через `aria-labelledby` заголовка.
- `EmptyState` має `role="status"`.
- Меню обгорнуто в `<nav aria-label="Основна навігація">`.
- Форма має `noValidate` — власну валідацію буде додано в Л 3.1.
