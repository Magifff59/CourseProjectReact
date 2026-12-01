import { useState } from 'react';
import AppButton from '../ui/AppButton.jsx';
import LinkButton from '../ui/LinkButton.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';

// Картка споруди. Локальний стан розгортання опису (useState) стосується лише
// цієї картки, тому не піднімається вгору. Вибір (isSelected/onSelect) —
// спільний стан, він приходить через props із контексту.
// Посилання «Деталі» веде на маршрут /structures/:structureId.
function StructureCard({ structure, isSelected = false, onSelect }) {
  const { id, name, category, available, description } = structure;
  const [isExpanded, setIsExpanded] = useState(false);
  const titleId = `structure-${id}-title`;
  const descriptionId = `structure-${id}-description`;

  return (
    <article
      className={isSelected ? 'structure-card structure-card--selected' : 'structure-card'}
      aria-labelledby={titleId}
    >
      <header className="structure-card__header">
        <h3 id={titleId} className="structure-card__title">
          {name}
        </h3>
        <span className="structure-card__category">{category}</span>
      </header>

      <p id={descriptionId} className="structure-card__description" hidden={!isExpanded}>
        {description}
      </p>

      <div className="structure-card__footer">
        <StatusBadge tone={available ? 'ready' : 'pending'}>
          {available ? 'Майданчик готовий' : 'Потрібна підготовка'}
        </StatusBadge>
        <div className="structure-card__actions">
          <AppButton
            variant="secondary"
            aria-expanded={isExpanded}
            aria-controls={descriptionId}
            onClick={() => setIsExpanded((previous) => !previous)}
          >
            {isExpanded ? 'Згорнути опис' : 'Показати опис'}
          </AppButton>
          <AppButton
            variant={isSelected ? 'primary' : 'secondary'}
            aria-pressed={isSelected}
            disabled={!onSelect}
            onClick={() => onSelect?.(id)}
          >
            {isSelected ? 'Обрано' : 'Обрати'}
          </AppButton>
          <LinkButton
            to={`/structures/${id}`}
            variant="secondary"
            aria-label={`Деталі: ${name}`}
          >
            Деталі
          </LinkButton>
        </div>
      </div>
    </article>
  );
}

export default StructureCard;
