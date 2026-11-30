import EmptyState from '../ui/EmptyState.jsx';
import StructureCard from './StructureCard.jsx';

// Предметний компонент: список споруд. Стабільний key — id запису, а не індекс.
function StructureList({ structures = [], onSelect }) {
  if (structures.length === 0) {
    return <EmptyState title="Споруд поки немає" />;
  }

  return (
    <ul className="structure-list">
      {structures.map((structure) => (
        <li key={structure.id}>
          <StructureCard structure={structure} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}

export default StructureList;
