import { ServiceError } from './serviceError.js';

// HTTP-адаптер з тим самим інтерфейсом, що й mock. Очікуваний REST API:
// GET /structures, GET /structures/:id, GET|POST /tasks, GET|PATCH|DELETE /tasks/:id
export function createHttpTasksService(baseUrl) {
  async function request(path, { method = 'GET', body, signal } = {}) {
    let response;
    try {
      response = await fetch(`${baseUrl}${path}`, {
        method,
        signal,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (error) {
      if (error.name === 'AbortError') {
        throw error;
      }
      throw new ServiceError('Немає з’єднання із сервером.');
    }

    // fetch не відхиляє Promise при 404/500 — статус перевіряється вручну.
    if (!response.ok) {
      throw new ServiceError(`Помилка сервера (HTTP ${response.status}).`, response.status);
    }
    if (response.status === 204 || method === 'DELETE') {
      return null;
    }
    try {
      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        throw error;
      }
      throw new ServiceError('Сервер повернув некоректну відповідь.', response.status);
    }
  }

  // Для запиту за id відповідь 404 означає «запису немає», а не збій.
  async function requestOrNull(path, options) {
    try {
      return await request(path, options);
    } catch (error) {
      if (error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  const byId = (resource, id) => `/${resource}/${encodeURIComponent(id)}`;

  return {
    getStructures: ({ signal } = {}) => request('/structures', { signal }),
    getStructureById: (id, { signal } = {}) => requestOrNull(byId('structures', id), { signal }),
    getTasks: ({ signal } = {}) => request('/tasks', { signal }),
    getTaskById: (id, { signal } = {}) => requestOrNull(byId('tasks', id), { signal }),
    createTask: (values) =>
      request('/tasks', {
        method: 'POST',
        body: { ...values, createdAt: new Date().toISOString() },
      }),
    updateTask: (id, changes) => request(byId('tasks', id), { method: 'PATCH', body: changes }),
    deleteTask: (id) => request(byId('tasks', id), { method: 'DELETE' }),
  };
}
