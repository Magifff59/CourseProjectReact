import AppButton from '../ui/AppButton.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';

// Предметний компонент: картка однієї споруди. Чистий — залежить лише від props.
// `onSelect` необов’язковий: без нього кнопка «Обрати» вимкнена
// (реальний вибір з’явиться в Л 2.1).
function StructureCard({ structure, onSelect }) {
  const { id, name, category, available, description } = structure;
  const titleId = `structure-${id}-title`;

  return (
    <article className="structure-card" aria-labelledby={titleId}>
      <header className="structure-card__header">
        <h3 id={titleId} className="structure-card__title">
          {name}
        </h3>
        <span className="structure-card__category">{category}</span>
      </header>
      <p className="structure-card__description">{description}</p>
      <div className="structure-card__footer">
        <StatusBadge tone={available ? 'ready' : 'pending'}>
          {available ? 'Майданчик готовий' : 'Потрібна підготовка'}
        </StatusBadge>
        <AppButton
          variant="secondary"
          disabled={!onSelect}
          onClick={() => onSelect?.(id)}
        >
          Обрати
        </AppButton>
      </div>
    </article>
  );
}

export default StructureCard;
