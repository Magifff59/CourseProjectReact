// Елемент списку: картка однієї споруди. Компонент чистий — залежить лише від props.
function StructureCard({ structure }) {
  const { name, category, available, description } = structure;

  return (
    <article className="structure-card">
      <header className="structure-card__header">
        <h3 className="structure-card__title">{name}</h3>
        <span className="structure-card__category">{category}</span>
      </header>
      <p className="structure-card__description">{description}</p>
      <p
        className={
          available
            ? 'status-badge status-badge--ready'
            : 'status-badge status-badge--pending'
        }
      >
        {available ? 'Майданчик готовий' : 'Потрібна підготовка'}
      </p>
    </article>
  );
}

export default StructureCard;
