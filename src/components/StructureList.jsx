import StructureCard from './StructureCard.jsx';

// Відображає список споруд. Стабільний key — id запису, а не індекс масиву.
function StructureList({ structures }) {
  if (structures.length === 0) {
    return <p role="status">Споруд поки немає.</p>;
  }

  return (
    <ul className="structure-list">
      {structures.map((structure) => (
        <li key={structure.id}>
          <StructureCard structure={structure} />
        </li>
      ))}
    </ul>
  );
}

export default StructureList;
