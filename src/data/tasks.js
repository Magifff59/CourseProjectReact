// Демонстраційні задачі для сторінок журналу (Л 2.2).
// Це лише статичні дані для перегляду й редагування маршрутів;
// створення, збереження та видалення задач буде реалізовано в Л 3.1.
// `structureId` посилається на `id` споруди з structures.js.
// Правило предметної області: якщо durationHours > 4, то needsHelp === true.
export const tasks = [
  {
    id: 'task-1',
    structureId: 'str-1',
    purpose:
      'Підготувати майданчик для ферми заліза: розрахувати зону спавну та встановити воронки зі скринею.',
    durationHours: 6,
    needsHelp: true,
  },
  {
    id: 'task-2',
    structureId: 'str-3',
    purpose: 'Побудувати рамку порталу 4×5 з обсидіану та з’єднати її з базою тунелем.',
    durationHours: 3,
    needsHelp: false,
  },
  {
    id: 'task-3',
    structureId: 'str-4',
    purpose: 'Зібрати перший ряд сортувальника на 8 слотів із воронок і компараторів.',
    durationHours: 5,
    needsHelp: true,
  },
  {
    id: 'task-4',
    structureId: 'str-2',
    purpose: 'Розширити поле пшениці на два ряди та додати скриню для врожаю.',
    durationHours: 2,
    needsHelp: false,
  },
];
