import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import Section from '../components/ui/Section.jsx';
import TaskDraftEditor from '../components/tasks/TaskDraftEditor.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import { tasks } from '../data/tasks.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Маршрут /tasks/:taskId/edit. Поля форми ініціалізуються даними задачі.
// Збереження змін — Л 3.1, тому тут лише відкривається чернетка для перегляду.
function TaskEditPage() {
  const { taskId } = useParams();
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

  // key змушує React створити редактор заново при переході /tasks/a/edit → /tasks/b/edit,
  // тому початкові значення useState завжди відповідають поточній задачі.
  return <TaskEditor key={task.id} task={task} />;
}

function TaskEditor({ task }) {
  const navigate = useNavigate();
  const [structureId, setStructureId] = useState(task.structureId);

  const initialValues = {
    purpose: task.purpose,
    durationHours: String(task.durationHours),
    needsHelp: task.needsHelp,
  };

  return (
    <Section id="task-edit" title="Редагування задачі (чернетка)">
      <TaskDraftEditor
        structures={structures}
        selectedId={structureId}
        initialValues={initialValues}
        onSelectStructure={setStructureId}
        onResetStructure={() => setStructureId(task.structureId)}
        onCancel={() => navigate('/tasks')}
      />
    </Section>
  );
}

export default TaskEditPage;
