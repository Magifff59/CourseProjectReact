import { useEffect, useReducer } from 'react';
import { initialTasks } from '../data/tasks.js';
import { TasksContext } from './tasksContextObject.js';
import { createInitialState, tasksReducer } from './tasksReducer.js';

const NOTICE_TIMEOUT_MS = 6000;

// Провайдер колекції задач у пам'яті (Л 3.1). Дані живуть, поки відкрита сторінка:
// після перезавантаження повертаються демонстраційні — збереження буде в Л 3.2.
export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, initialTasks, createInitialState);
  const { tasks, notice } = state;

  // Сповіщення зникає саме. Кожна дія створює новий об'єкт notice, тому таймер
  // перезапускається; cleanup скасовує попередній таймер.
  useEffect(() => {
    if (!notice) {
      return undefined;
    }
    const timerId = setTimeout(() => dispatch({ type: 'notice_dismissed' }), NOTICE_TIMEOUT_MS);
    return () => clearTimeout(timerId);
  }, [notice]);

  const createTask = (values) => {
    const task = {
      ...values,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'task_created', task });
    return task;
  };

  const updateTask = (id, changes) => dispatch({ type: 'task_updated', id, changes });
  const deleteTask = (id) => dispatch({ type: 'task_deleted', id });
  const dismissNotice = () => dispatch({ type: 'notice_dismissed' });

  const value = { tasks, notice, createTask, updateTask, deleteTask, dismissNotice };

  return <TasksContext value={value}>{children}</TasksContext>;
}
