import LinkButton from '../ui/LinkButton.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';

// Картка задачі в журналі. Назва споруди приходить готовою через props
// (пошук за structureId виконує список), тому картка залишається чистою.
function TaskCard({ task, structureName = null }) {
  const { id, purpose, durationHours, needsHelp } = task;
  const titleId = `task-${id}-title`;
  const title = structureName ?? 'Споруду не знайдено';

  return (
    <article className="task-card" aria-labelledby={titleId}>
      <header className="task-card__header">
        <h3 id={titleId} className="task-card__title">
          {title}
        </h3>
        <span className="task-card__duration">{durationHours} год</span>
      </header>

      <p className="task-card__purpose">{purpose}</p>

      <div className="task-card__footer">
        <StatusBadge tone={needsHelp ? 'pending' : 'neutral'}>
          {needsHelp ? 'Потрібен напарник' : 'Без напарника'}
        </StatusBadge>
        <LinkButton
          to={`/tasks/${id}/edit`}
          variant="secondary"
          aria-label={`Редагувати задачу: ${title}`}
        >
          Редагувати
        </LinkButton>
      </div>
    </article>
  );
}

export default TaskCard;
