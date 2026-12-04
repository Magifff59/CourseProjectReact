import { useNavigate, useSearchParams } from 'react-router';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import Section from '../components/ui/Section.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useSelectedStructure from '../hooks/useSelectedStructure.js';
import useStructures from '../hooks/useStructures.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /tasks/new. Початкова споруда: ?structureId=..., інакше спільний вибір із контексту.
// Форма монтується після завантаження каталогу, бо початкові значення читаються один раз.
function TaskCreatePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedId } = useSelectedStructure();
  const { structures, isLoading, error, retry } = useStructures();
  const { createTask } = useTasks();

  useDocumentTitle(`Нова задача — ${APP_TITLE}`);

  const requestedId = searchParams.has('structureId')
    ? searchParams.get('structureId')
    : selectedId;
  const initialStructureId = structures.find((item) => item.id === requestedId)?.id ?? '';

  return (
    <Section id="task-create" title="Нова задача на будівництво">
      <AsyncStatus isLoading={isLoading} error={error} onRetry={retry}>
        <TaskForm
          key={initialStructureId}
          structures={structures}
          initialValues={{
            structureId: initialStructureId,
            purpose: '',
            durationHours: '1',
            needsHelp: false,
          }}
          submitLabel="Створити задачу"
          onSubmit={createTask}
          onSaved={() => navigate('/tasks')}
          onCancel={() => navigate('/tasks')}
        />
      </AsyncStatus>
    </Section>
  );
}

export default TaskCreatePage;
