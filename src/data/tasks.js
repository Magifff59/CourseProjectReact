// Початкові (демонстраційні) задачі для журналу.
// З Л 3.1 це лише стартове значення для TasksProvider: поточна колекція живе в провайдері
// (створення, редагування, видалення), а цей масив не змінюється.
// `structureId` посилається на `id` споруди з structures.js; `createdAt` — дата додавання (ISO).
// Правило предметної області: якщо durationHours > 4, то needsHelp === true.
export const initialTasks = [
  {
    id: 'task-1',
    structureId: 'str-1',
    purpose:
      'Підготувати майданчик для ферми заліза: розрахувати зону спавну та встановити воронки зі скринею.',
    durationHours: 6,
    needsHelp: true,
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 'task-2',
    structureId: 'str-3',
    purpose: 'Побудувати рамку порталу 4×5 з обсидіану та з’єднати її з базою тунелем.',
    durationHours: 3,
    needsHelp: false,
    createdAt: '2026-11-21T12:30:00.000Z',
  },
  {
    id: 'task-3',
    structureId: 'str-4',
    purpose: 'Зібрати перший ряд сортувальника на 8 слотів із воронок і компараторів.',
    durationHours: 5,
    needsHelp: true,
    createdAt: '2026-11-22T09:15:00.000Z',
  },
  {
    id: 'task-4',
    structureId: 'str-2',
    purpose: 'Розширити поле пшениці на два ряди та додати скриню для врожаю.',
    durationHours: 2,
    needsHelp: false,
    createdAt: '2026-11-23T16:45:00.000Z',
  },
];
