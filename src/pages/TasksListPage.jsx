import EmptyState from '../components/ui/EmptyState.jsx';
import Section from '../components/ui/Section.jsx';
import TaskFilters from '../components/tasks/TaskFilters.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useTaskFilters from '../hooks/useTaskFilters.js';
import useTasks from '../hooks/useTasks.js';

// Індексний маршрут /tasks: список задач із пошуком, фільтрами й сортуванням (в URL)
// та видаленням із підтвердженням.
function TasksListPage() {
  const { tasks, deleteTask } = useTasks();
  const filters = useTaskFilters(tasks, structures);

  useDocumentTitle(`Журнал задач — ${APP_TITLE}`);

  const handleDelete = (task) => {
    const structure = structures.find((item) => item.id === task.structureId);
    const title = structure?.name ?? 'Споруду не знайдено';
    if (window.confirm(`Видалити задачу «${title}»? Цю дію не можна скасувати.`)) {
      deleteTask(task.id);
    }
  };

  return (
    <Section id="tasks-list" title="Заплановані задачі" count={filters.visibleTasks.length}>
      <TaskFilters
        query={filters.query}
        structureId={filters.structureId}
        help={filters.help}
        sort={filters.sort}
        structures={structures}
        onQueryChange={filters.setQuery}
        onStructureChange={filters.setStructure}
        onHelpChange={filters.setHelp}
        onSortChange={filters.setSort}
        onReset={filters.resetFilters}
      />

      {tasks.length > 0 && filters.visibleTasks.length === 0 ? (
        <EmptyState title="За обраними умовами задач не знайдено" />
      ) : (
        <TaskList tasks={filters.visibleTasks} structures={structures} onDelete={handleDelete} />
      )}
    </Section>
  );
}

export default TasksListPage;
