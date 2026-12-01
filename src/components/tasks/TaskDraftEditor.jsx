import { useState } from 'react';
import TaskDraftForm from './TaskDraftForm.jsx';
import TaskDraftSummary from './TaskDraftSummary.jsx';

const emptyDraft = { purpose: '', durationHours: '1', needsHelp: false };

// Спільний блок «форма + підсумок» для сторінок /tasks/new та /tasks/:taskId/edit.
// Поля чернетки (purpose, durationHours, needsHelp) — локальний стан цього блоку.
// Вибір споруди керується ззовні (selectedId + onSelectStructure): на сторінці
// створення він береться з URL, на сторінці редагування — зі стану сторінки.
function TaskDraftEditor({
  structures = [],
  selectedId = '',
  initialValues = emptyDraft,
  onSelectStructure,
  onResetStructure,
  onCancel,
}) {
  const [draft, setDraft] = useState(initialValues);

  // Похідне значення — обчислюється під час рендеру.
  const selectedStructure = structures.find((item) => item.id === selectedId) ?? null;

  // Функціональне оновлення: новий об'єкт, попередній не мутується.
  const handleDraftChange = (name, value) => {
    setDraft((previous) => ({ ...previous, [name]: value }));
  };

  const handleReset = () => {
    setDraft(initialValues);
    onResetStructure?.();
  };

  return (
    <div className="draft-layout">
      <TaskDraftForm
        structures={structures}
        selectedId={selectedId}
        values={draft}
        onSelectStructure={onSelectStructure}
        onChange={handleDraftChange}
        onReset={handleReset}
        onCancel={onCancel}
      />
      <TaskDraftSummary structure={selectedStructure} draft={draft} />
    </div>
  );
}

export default TaskDraftEditor;
