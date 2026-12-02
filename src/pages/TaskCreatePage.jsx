import { useNavigate, useSearchParams } from 'react-router';
import Section from '../components/ui/Section.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useSelectedStructure from '../hooks/useSelectedStructure.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /tasks/new. Початкова споруда визначається так:
//   1) параметр ?structureId=... (посилання зі сторінки деталей);
//   2) інакше — спільний вибір із контексту (кнопка «Обрати» в каталозі).
// Далі вибір живе в полі форми. Після збереження — перехід до списку.
function TaskCreatePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedId } = useSelectedStructure();
  const { createTask } = useTasks();

  useDocumentTitle(`Нова задача — ${APP_TITLE}`);

  const requestedId = searchParams.has('structureId')
    ? searchParams.get('structureId')
    : selectedId;
  // Невідомий id (ручна правка URL) трактується як «споруду не обрано».
  const initialStructureId = structures.find((item) => item.id === requestedId)?.id ?? '';

  const handleSubmit = (payload) => {
    createTask(payload);
    navigate('/tasks');
  };

  return (
    <Section id="task-create" title="Нова задача на будівництво">
      {/* key: при зміні початкової споруди форма створюється заново з новими значеннями. */}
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
        onSubmit={handleSubmit}
        onCancel={() => navigate('/tasks')}
      />
    </Section>
  );
}

export default TaskCreatePage;
