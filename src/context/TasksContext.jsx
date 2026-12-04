import { useEffect, useReducer, useState } from 'react';
import { tasksService } from '../services/index.js';
import { TasksContext } from './tasksContextObject.js';
import { createInitialState, tasksReducer } from './tasksReducer.js';

const NOTICE_TIMEOUT_MS = 6000;

// Провайдер колекції задач. Дані отримує й змінює лише через tasksService.
export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, undefined, createInitialState);
  const [attempt, setAttempt] = useState(0);
  const { tasks, isLoading, error, notice } = state;

  useEffect(() => {
    const controller = new AbortController();
    let isCancelled = false;

    tasksService.getTasks({ signal: controller.signal }).then(
      (loaded) => {
        if (!isCancelled) dispatch({ type: 'load_succeeded', tasks: loaded });
      },
      (loadError) => {
        if (!isCancelled) dispatch({ type: 'load_failed', error: loadError });
      },
    );

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [attempt]);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }
    const timerId = setTimeout(() => dispatch({ type: 'notice_dismissed' }), NOTICE_TIMEOUT_MS);
    return () => clearTimeout(timerId);
  }, [notice]);

  const retry = () => {
    dispatch({ type: 'load_started' });
    setAttempt((previous) => previous + 1);
  };

  // Стан змінюється лише після успішної відповіді; помилка передається тому, хто викликав.
  const createTask = async (values) => {
    const task = await tasksService.createTask(values);
    dispatch({ type: 'task_created', task });
    return task;
  };

  const updateTask = async (id, changes) => {
    const task = await tasksService.updateTask(id, changes);
    dispatch({ type: 'task_updated', task });
    return task;
  };

  const deleteTask = async (id) => {
    await tasksService.deleteTask(id);
    dispatch({ type: 'task_deleted', id });
  };

  const dismissNotice = () => dispatch({ type: 'notice_dismissed' });

  const value = {
    tasks,
    isLoading,
    error,
    retry,
    notice,
    createTask,
    updateTask,
    deleteTask,
    dismissNotice,
  };

  return <TasksContext value={value}>{children}</TasksContext>;
}
