import EmptyState from '../ui/EmptyState.jsx';
import StructureCard from './StructureCard.jsx';

// Список споруд. Стабільний key — id запису, а не індекс.
function StructureList({
  structures = [],
  selectedId = null,
  onSelect,
  emptyTitle = 'Споруд поки немає',
}) {
  if (structures.length === 0) {
    return <EmptyState title={emptyTitle} />;
  }

  return (
    <ul className="structure-list">
      {structures.map((structure) => (
        <li key={structure.id}>
          <StructureCard
            structure={structure}
            isSelected={structure.id === selectedId}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  );
}

export default StructureList;
