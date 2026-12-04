import EmptyState from '../ui/EmptyState.jsx';
import LinkButton from '../ui/LinkButton.jsx';
import TaskCard from './TaskCard.jsx';

// Список задач. Стабільний key — id задачі, а не індекс.
function TaskList({ tasks = [], structures = [], onDelete, deletingIds = [] }) {
  if (tasks.length === 0) {
    return (
      <EmptyState title="У журналі поки немає задач">
        <LinkButton to="/tasks/new">Створити першу задачу</LinkButton>
      </EmptyState>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => {
        const structure = structures.find((item) => item.id === task.structureId);
        return (
          <li key={task.id}>
            <TaskCard
              task={task}
              structureName={structure?.name ?? null}
              onDelete={onDelete}
              isDeleting={deletingIds.includes(task.id)}
            />
          </li>
        );
      })}
    </ul>
  );
}

export default TaskList;
