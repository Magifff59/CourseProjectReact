import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';
import App from '../App.jsx';
import { structures } from '../data/structures.js';
import { initialTasks } from '../data/tasks.js';
import { tasksService } from '../services/index.js';

// Підміна читання даних: без localStorage та штучної затримки.
export function mockServiceData({ tasks = initialTasks } = {}) {
  vi.spyOn(tasksService, 'getStructures').mockResolvedValue(structures);
  vi.spyOn(tasksService, 'getTasks').mockResolvedValue(tasks);
}

// Увесь застосунок із провайдерами; MemoryRouter задає початкову адресу.
export function renderApp(path = '/') {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return { user };
}
