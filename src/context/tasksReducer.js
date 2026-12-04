// Чистий reducer колекції задач і стану її завантаження. Попередній стан не мутується.
// Запити до сервісу виконуються в провайдері; reducer отримує вже готовий результат.
export function createInitialState() {
  return { tasks: [], isLoading: true, error: null, notice: null };
}

export function tasksReducer(state, action) {
  switch (action.type) {
    case 'load_started':
      return { ...state, isLoading: true, error: null };
    case 'load_succeeded':
      return { ...state, tasks: action.tasks, isLoading: false, error: null };
    case 'load_failed':
      return { ...state, isLoading: false, error: action.error };
    case 'task_created':
      return {
        ...state,
        tasks: [...state.tasks, action.task],
        notice: { message: 'Задачу створено.' },
      };
    case 'task_updated':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.task.id ? action.task : task)),
        notice: { message: 'Зміни збережено.' },
      };
    case 'task_deleted':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.id),
        notice: { message: 'Задачу видалено.' },
      };
    case 'notice_dismissed':
      return { ...state, notice: null };
    default:
      throw new Error(`Невідома дія tasksReducer: ${action.type}`);
  }
}
