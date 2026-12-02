import { structures as defaultStructures } from '../data/structures.js';

// Межі з предметної області (єдине місце, де вони записані).
export const PURPOSE_MIN = 10;
export const PURPOSE_MAX = 500;
export const DURATION_MIN = 1;
export const DURATION_MAX = 8;
export const HELP_REQUIRED_OVER = 4;

// Чиста функція валідації: не читає DOM і стан, не змінює аргументи.
// Приймає значення форми, повертає об'єкт помилок { поле: 'текст українською' }.
// Порожній об'єкт означає, що дані коректні.
// Список споруд передається другим аргументом (за замовчуванням — каталог), щоб функцію було легко тестувати.
export function validateTask(values, structures = defaultStructures) {
  const errors = {};

  // 1. Споруда: обов'язково обрана й існує в каталозі.
  const structureId = values.structureId ?? '';
  if (structureId === '') {
    errors.structureId = 'Оберіть споруду зі списку';
  } else if (!structures.some((item) => item.id === structureId)) {
    errors.structureId = 'Обрана споруда не існує в каталозі';
  }

  // 2. Опис: після trim від 10 до 500 символів.
  const purposeLength = String(values.purpose ?? '').trim().length;
  if (purposeLength === 0) {
    errors.purpose = 'Опишіть, що саме потрібно побудувати';
  } else if (purposeLength < PURPOSE_MIN) {
    errors.purpose = `Опис занадто короткий: мінімум ${PURPOSE_MIN} символів (зараз ${purposeLength})`;
  } else if (purposeLength > PURPOSE_MAX) {
    errors.purpose = `Опис занадто довгий: максимум ${PURPOSE_MAX} символів (зараз ${purposeLength})`;
  }

  // 3. Тривалість: ціле число від 1 до 8 (з поля вводу приходить рядок).
  const rawDuration = String(values.durationHours ?? '').trim();
  const duration = Number(rawDuration);
  if (rawDuration === '') {
    errors.durationHours = 'Вкажіть тривалість у годинах';
  } else if (!Number.isInteger(duration) || duration < DURATION_MIN || duration > DURATION_MAX) {
    errors.durationHours = `Тривалість має бути цілим числом від ${DURATION_MIN} до ${DURATION_MAX} годин`;
  } else if (duration > HELP_REQUIRED_OVER && values.needsHelp !== true) {
    // 4. Залежність між полями: перевіряється лише для коректної тривалості.
    errors.needsHelp =
      "Для задач тривалістю понад 4 години обов'язково потрібно вказати допомогу напарника";
  }

  return errors;
}

export function isTaskValid(values, structures = defaultStructures) {
  return Object.keys(validateTask(values, structures)).length === 0;
}

// Перетворює значення форми (рядки) на дані задачі: trim опису, число замість рядка.
export function toTaskPayload(values) {
  return {
    structureId: values.structureId,
    purpose: String(values.purpose).trim(),
    durationHours: Number(values.durationHours),
    needsHelp: values.needsHelp === true,
  };
}
