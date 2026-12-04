import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { tasksService } from '../services/index.js';
import { ServiceError } from '../services/serviceError.js';
import { mockServiceData, renderApp } from './renderApp.jsx';

const PURPOSE = 'Побудувати платформу для ферми';

// Форма з'являється після завантаження каталогу.
async function openForm() {
  const { user } = renderApp('/tasks/new');
  const submit = await screen.findByRole('button', { name: 'Створити задачу' });
  const purpose = screen.getByRole('textbox', { name: /Опис задачі/ });
  return { user, submit, purpose };
}

async function fillForm(user, purpose) {
  await user.selectOptions(screen.getByRole('combobox', { name: /Споруда/ }), 'str-1');
  await user.type(purpose, PURPOSE);
}

describe('Форма створення задачі', () => {
  beforeEach(() => {
    mockServiceData({ tasks: [] });
  });

  it('показує помилки та не викликає сервіс при невалідному вводі', async () => {
    const create = vi.spyOn(tasksService, 'createTask');
    const { user, submit, purpose } = await openForm();

    await user.click(submit);

    expect(screen.getByText('Оберіть споруду зі списку')).toBeInTheDocument();
    expect(screen.getByText('Опишіть, що саме потрібно побудувати')).toBeInTheDocument();
    expect(purpose).toHaveAttribute('aria-invalid', 'true');
    expect(create).not.toHaveBeenCalled();
  });

  it('створює задачу та переходить до списку зі сповіщенням', async () => {
    const create = vi.spyOn(tasksService, 'createTask').mockImplementation(async (values) => ({
      ...values,
      id: 'task-new',
      createdAt: '2026-12-01T10:00:00.000Z',
    }));
    const { user, submit, purpose } = await openForm();

    await fillForm(user, purpose);
    await user.click(submit);

    expect(create).toHaveBeenCalledWith({
      structureId: 'str-1',
      purpose: PURPOSE,
      durationHours: 1,
      needsHelp: false,
    });
    // Спершу чекаємо сторінку списку, щоб не знайти текст у самій формі.
    expect(await screen.findByRole('heading', { name: /Заплановані задачі/ })).toBeInTheDocument();
    expect(screen.getByText('Задачу створено.')).toBeInTheDocument();
    expect(screen.getByText(PURPOSE)).toBeInTheDocument();
  });

  it('блокує кнопку під час збереження', async () => {
    // Проміс, що не завершується: форма залишається у стані відправки.
    const create = vi.spyOn(tasksService, 'createTask').mockReturnValue(new Promise(() => {}));
    const { user, submit, purpose } = await openForm();

    await fillForm(user, purpose);
    await user.click(submit);

    expect(screen.getByRole('button', { name: 'Збереження...' })).toBeDisabled();
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('зберігає чернетку та показує повідомлення при помилці сервісу', async () => {
    vi.spyOn(tasksService, 'createTask').mockRejectedValue(new ServiceError('Сервер недоступний.'));
    const { user, submit, purpose } = await openForm();

    await fillForm(user, purpose);
    await user.click(submit);

    expect(await screen.findByRole('alert')).toHaveTextContent('Сервер недоступний.');
    expect(purpose).toHaveValue(PURPOSE);
    expect(screen.getByRole('combobox', { name: /Споруда/ })).toHaveValue('str-1');
    expect(submit).toBeEnabled();
  });
});
