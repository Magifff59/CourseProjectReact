import { createHttpTasksService } from './httpTasksService.js';
import { mockTasksService } from './mockTasksService.js';

// Єдина точка вибору джерела даних (.env → VITE_DATA_SOURCE). Решта коду імпортує лише tasksService.
const dataSource = import.meta.env.VITE_DATA_SOURCE ?? 'mock';
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export const tasksService =
  dataSource === 'http' ? createHttpTasksService(apiUrl) : mockTasksService;
