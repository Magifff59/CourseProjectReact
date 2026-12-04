import { createContext } from 'react';

// Контекст колекції задач. Значення:
// { tasks, isLoading, error, retry, notice, createTask, updateTask, deleteTask, dismissNotice }.
export const TasksContext = createContext(null);
