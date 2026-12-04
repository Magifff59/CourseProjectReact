import { act, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { initialTasks } from '../data/tasks.js';
import useAsync from '../hooks/useAsync.js';
import { tasksService } from '../services/index.js';
import { ServiceError } from '../services/serviceError.js';
import { mockServiceData, renderApp } from './renderApp.jsx';

// Проміс, який тест завершує вручну.
function deferred() {
  let resolve;
  const promise = new Promise((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

describe('Асинхронні стани', () => {
  it('показує індикатор завантаження, а потім задачі', async () => {
    mockServiceData();
    const request = deferred();
    tasksService.getTasks.mockReturnValue(request.promise);
    renderApp('/tasks');

    expect(screen.getByText('Завантаження задач…')).toBeInTheDocument();

    await act(async () => request.resolve(initialTasks));

    expect(screen.getByText(initialTasks[0].purpose)).toBeInTheDocument();
    expect(screen.queryByText('Завантаження задач…')).not.toBeInTheDocument();
  });

  it('після помилки повторює запит кнопкою «Спробувати ще раз»', async () => {
    mockServiceData();
    tasksService.getTasks.mockRejectedValueOnce(new ServiceError('Збій завантаження.'));
    const { user } = renderApp('/tasks');

    expect(await screen.findByRole('alert')).toHaveTextContent('Збій завантаження.');

    await user.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));

    expect(await screen.findByText(initialTasks[0].purpose)).toBeInTheDocument();
    expect(tasksService.getTasks).toHaveBeenCalledTimes(2);
  });

  it('useAsync ігнорує застарілу відповідь', async () => {
    const first = deferred();
    const second = deferred();
    const loadFirst = vi.fn(() => first.promise);
    const loadSecond = vi.fn(() => second.promise);
    const { result, rerender } = renderHook(({ load }) => useAsync(load), {
      initialProps: { load: loadFirst },
    });

    rerender({ load: loadSecond });
    await act(async () => second.resolve('нові дані'));
    await act(async () => first.resolve('старі дані'));

    expect(result.current.data).toBe('нові дані');
    expect(loadFirst.mock.calls[0][0].signal.aborted).toBe(true);
  });
});
