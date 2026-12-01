import { useNavigate, useSearchParams } from 'react-router';
import Section from '../components/ui/Section.jsx';
import TaskDraftEditor from '../components/tasks/TaskDraftEditor.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useSelectedStructure from '../hooks/useSelectedStructure.js';

// Маршрут /tasks/new. Споруда визначається так:
//   1) параметр ?structureId=... (посилання зі сторінки деталей, переживає оновлення);
//   2) інакше — спільний вибір із контексту (кнопка «Обрати» в каталозі).
// Значення виводиться під час рендеру, окремого useState для нього немає.
function TaskCreatePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedId, clearSelection } = useSelectedStructure();

  useDocumentTitle(`Нова задача — ${APP_TITLE}`);

  const requestedId = searchParams.has('structureId')
    ? searchParams.get('structureId')
    : selectedId;
  // Невідомий id (ручна правка URL) трактується як «споруду не обрано».
  const structureId = structures.find((item) => item.id === requestedId)?.id ?? '';

  // Вибір у формі записується в URL: replace не засмічує історію переходів.
  const handleSelectStructure = (id) => {
    setSearchParams({ structureId: id }, { replace: true });
  };

  const handleResetStructure = () => {
    clearSelection();
    setSearchParams({}, { replace: true });
  };

  return (
    <Section id="task-create" title="Нова задача на будівництво (чернетка)">
      <TaskDraftEditor
        structures={structures}
        selectedId={structureId}
        onSelectStructure={handleSelectStructure}
        onResetStructure={handleResetStructure}
        onCancel={() => navigate('/tasks')}
      />
    </Section>
  );
}

export default TaskCreatePage;
