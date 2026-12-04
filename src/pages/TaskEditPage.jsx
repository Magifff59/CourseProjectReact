import { useNavigate, useParams } from 'react-router';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import Section from '../components/ui/Section.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStructures from '../hooks/useStructures.js';
import useTaskDetails from '../hooks/useTaskDetails.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /tasks/:taskId/edit. Задача завантажується за id; потрібен також каталог споруд.
function TaskEditPage() {
  const { taskId } = useParams();
  const details = useTaskDetails(taskId);
  const catalog = useStructures();
  const { updateTask } = useTasks();
  const navigate = useNavigate();

  const task = details.data;
  const isLoading = details.isLoading || catalog.isLoading;
  const error = details.error ?? catalog.error;

  let title = 'Редагування задачі';
  if (!isLoading && !error && !task) title = 'Задачу не знайдено';
  useDocumentTitle(`${title} — ${APP_TITLE}`);

  const retry = () => {
    if (details.error) details.retry();
    if (catalog.error) catalog.retry();
  };

  return (
    <Section id="task-edit" title={title}>
      <AsyncStatus
        isLoading={isLoading}
        error={error}
        onRetry={retry}
        loadingText="Завантаження задачі…"
      >
        {task ? (
          <TaskForm
            key={task.id}
            structures={catalog.structures}
            initialValues={{
              structureId: task.structureId,
              purpose: task.purpose,
              durationHours: String(task.durationHours),
              needsHelp: task.needsHelp,
            }}
            submitLabel="Зберегти зміни"
            onSubmit={(payload) => updateTask(task.id, payload)}
            onSaved={() => navigate('/tasks')}
            onCancel={() => navigate('/tasks')}
          />
        ) : (
          <EmptyState title={`Задачі з ідентифікатором «${taskId}» немає в журналі`}>
            <LinkButton to="/tasks" variant="secondary">
              До списку задач
            </LinkButton>
          </EmptyState>
        )}
      </AsyncStatus>
    </Section>
  );
}

export default TaskEditPage;
