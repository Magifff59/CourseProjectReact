import { useState } from 'react';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Section from '../components/ui/Section.jsx';
import TaskFilters from '../components/tasks/TaskFilters.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStructures from '../hooks/useStructures.js';
import useTaskFilters from '../hooks/useTaskFilters.js';
import useTasks from '../hooks/useTasks.js';

// Індексний маршрут /tasks: список із фільтрами (в URL) і видаленням із підтвердженням.
function TasksListPage() {
  const { tasks, isLoading, error, retry, deleteTask } = useTasks();
  const catalog = useStructures();
  const { structures } = catalog;
  const filters = useTaskFilters(tasks, structures);
  const [deletingIds, setDeletingIds] = useState([]);
  const [deleteError, setDeleteError] = useState('');

  useDocumentTitle(`Журнал задач — ${APP_TITLE}`);

  const handleDelete = async (task) => {
    const structure = structures.find((item) => item.id === task.structureId);
    const title = structure?.name ?? 'Споруду не знайдено';
    if (!window.confirm(`Видалити задачу «${title}»? Цю дію не можна скасувати.`)) {
      return;
    }
    setDeleteError('');
    setDeletingIds((previous) => [...previous, task.id]);
    try {
      await deleteTask(task.id);
    } catch (failure) {
      setDeleteError(`Не вдалося видалити задачу. ${failure.message}`);
    } finally {
      setDeletingIds((previous) => previous.filter((id) => id !== task.id));
    }
  };

  const retryAll = () => {
    if (error) retry();
    if (catalog.error) catalog.retry();
  };

  const isReady = !isLoading && !catalog.isLoading && !error && !catalog.error;

  return (
    <Section
      id="tasks-list"
      title="Заплановані задачі"
      count={isReady ? filters.visibleTasks.length : undefined}
    >
      <AsyncStatus
        isLoading={isLoading || catalog.isLoading}
        error={error ?? catalog.error}
        onRetry={retryAll}
        loadingText="Завантаження задач…"
      >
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

        {deleteError ? (
          <p className="error-message" role="alert">
            {deleteError}
          </p>
        ) : null}

        {tasks.length > 0 && filters.visibleTasks.length === 0 ? (
          <EmptyState title="За обраними умовами задач не знайдено" />
        ) : (
          <TaskList
            tasks={filters.visibleTasks}
            structures={structures}
            onDelete={handleDelete}
            deletingIds={deletingIds}
          />
        )}
      </AsyncStatus>
    </Section>
  );
}

export default TasksListPage;
