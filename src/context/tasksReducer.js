// Чистий reducer колекції задач. Усі гілки повертають нові об'єкти/масиви
// (спред, map, filter) — попередній стан не мутується.
// Побічні дії (randomUUID, дата, confirm) виконуються поза reducer, до dispatch.
export function createInitialState(initialTasks) {
  return { tasks: initialTasks, notice: null };
}

export function tasksReducer(state, action) {
  switch (action.type) {
    case 'task_created':
      return {
        tasks: [...state.tasks, action.task],
        notice: { message: 'Задачу створено.' },
      };
    case 'task_updated':
      return {
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, ...action.changes } : task,
        ),
        notice: { message: 'Зміни збережено.' },
      };
    case 'task_deleted':
      return {
        tasks: state.tasks.filter((task) => task.id !== action.id),
        notice: { message: 'Задачу видалено.' },
      };
    case 'notice_dismissed':
      return { ...state, notice: null };
    default:
      throw new Error(`Невідома дія tasksReducer: ${action.type}`);
  }
}
