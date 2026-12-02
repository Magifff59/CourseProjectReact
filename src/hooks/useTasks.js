import { useContext } from 'react';
import { TasksContext } from '../context/tasksContextObject.js';

// Хук доступу до колекції задач з перевіркою наявності провайдера.
function useTasks() {
  const context = useContext(TasksContext);
  if (context === null) {
    throw new Error('useTasks має використовуватися всередині TasksProvider');
  }
  return context;
}

export default useTasks;
