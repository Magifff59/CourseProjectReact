import { createContext } from 'react';

// Контекст колекції задач. Значення: { tasks, notice, createTask, updateTask, deleteTask, dismissNotice }.
export const TasksContext = createContext(null);
