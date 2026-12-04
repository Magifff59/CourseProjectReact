import { structures } from '../data/structures.js';
import { initialTasks } from '../data/tasks.js';
import { ServiceError } from './serviceError.js';

// Імітаційний сервіс: дані задач у localStorage, відповіді — Promise із затримкою.
export const STORAGE_KEY = 'minecraft-guide:tasks';
export const BROKEN_KEY = 'minecraft-guide:tasks-broken';
// Імітація збою: прапорець у localStorage ('1') або слово FAIL_KEYWORD в описі задачі.
export const FAIL_FLAG_KEY = 'minecraft-guide:simulate-error';
export const FAIL_KEYWORD = '#fail';
const DELAY_MS = 500;

// Затримка, яку можна скасувати через AbortSignal.
function delay(signal) {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timerId);
      reject(new DOMException('Запит скасовано', 'AbortError'));
    };
    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, DELAY_MS);
    if (signal?.aborted) {
      abort();
    } else {
      signal?.addEventListener('abort', abort, { once: true });
    }
  });
}

async function respond(signal) {
  await delay(signal);
  if (localStorage.getItem(FAIL_FLAG_KEY) === '1') {
    throw new ServiceError('Імітація збою сервера. Спробуйте ще раз.', 500);
  }
}

const isTask = (item) =>
  item !== null &&
  typeof item === 'object' &&
  typeof item.id === 'string' &&
  typeof item.structureId === 'string' &&
  typeof item.purpose === 'string' &&
  Number.isInteger(item.durationHours) &&
  typeof item.needsHelp === 'boolean' &&
  typeof item.createdAt === 'string';

function writeTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    throw new ServiceError('Не вдалося зберегти дані у сховищі браузера.');
  }
}

// Порожнє сховище заповнюється демонстраційними даними. Пошкоджені дані
// не губляться: копія зберігається в BROKEN_KEY, а журнал відновлюється.
function readTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== null) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.every(isTask)) {
        return parsed;
      }
    } catch {
      // Некоректний JSON — нижче дані відновлюються.
    }
    localStorage.setItem(BROKEN_KEY, raw);
  }
  writeTasks(initialTasks);
  return initialTasks.map((task) => ({ ...task }));
}

function failOnKeyword(values) {
  if (values.purpose?.toLowerCase().includes(FAIL_KEYWORD)) {
    throw new ServiceError('Імітація помилки мережі під час збереження.', 503);
  }
}

export const mockTasksService = {
  async getStructures({ signal } = {}) {
    await respond(signal);
    return structures.map((item) => ({ ...item }));
  },

  async getStructureById(id, { signal } = {}) {
    await respond(signal);
    return structures.find((item) => item.id === id) ?? null;
  },

  async getTasks({ signal } = {}) {
    await respond(signal);
    return readTasks();
  },

  async getTaskById(id, { signal } = {}) {
    await respond(signal);
    return readTasks().find((task) => task.id === id) ?? null;
  },

  async createTask(values) {
    await respond();
    failOnKeyword(values);
    const task = { ...values, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    writeTasks([...readTasks(), task]);
    return task;
  },

  async updateTask(id, changes) {
    await respond();
    failOnKeyword(changes);
    const tasks = readTasks();
    const current = tasks.find((task) => task.id === id);
    if (!current) {
      throw new ServiceError('Задачу не знайдено. Можливо, її вже видалено.', 404);
    }
    const updated = { ...current, ...changes, id };
    writeTasks(tasks.map((task) => (task.id === id ? updated : task)));
    return updated;
  },

  async deleteTask(id) {
    await respond();
    writeTasks(readTasks().filter((task) => task.id !== id));
  },
};
