import { useNavigate, useParams } from 'react-router';
import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import Section from '../components/ui/Section.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /tasks/:taskId/edit. Форма заповнюється даними задачі з колекції;
// після збереження — оновлення в провайдері й перехід до списку.
function TaskEditPage() {
  const { taskId } = useParams();
  const { tasks, updateTask } = useTasks();
  const navigate = useNavigate();
  const task = tasks.find((item) => item.id === taskId) ?? null;

  useDocumentTitle(
    task ? `Редагування задачі — ${APP_TITLE}` : `Задачу не знайдено — ${APP_TITLE}`,
  );

  if (!task) {
    return (
      <Section id="task-edit" title="Задачу не знайдено">
        <EmptyState title={`Задачі з ідентифікатором «${taskId}» немає в журналі`}>
          <LinkButton to="/tasks" variant="secondary">
            До списку задач
          </LinkButton>
        </EmptyState>
      </Section>
    );
  }

  const handleSubmit = (payload) => {
    updateTask(task.id, payload);
    navigate('/tasks');
  };

  // key: при переході /tasks/a/edit → /tasks/b/edit форма створюється заново,
  // тому початкові значення useState завжди відповідають поточній задачі.
  return (
    <Section id="task-edit" title="Редагування задачі">
      <TaskForm
        key={task.id}
        structures={structures}
        initialValues={{
          structureId: task.structureId,
          purpose: task.purpose,
          durationHours: String(task.durationHours),
          needsHelp: task.needsHelp,
        }}
        submitLabel="Зберегти зміни"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/tasks')}
      />
    </Section>
  );
}

export default TaskEditPage;
