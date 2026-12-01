import { useState } from 'react';
import { SelectedStructureContext } from './structureContextObject.js';

// Контекст спільного вибору споруди. Зберігається лише `selectedId`:
// сам об'єкт споруди виводиться з id під час рендеру (єдине джерело істини).

export function SelectedStructureProvider({ children }) {
  const [selectedId, setSelectedId] = useState(null);

  const value = {
    selectedId,
    selectStructure: setSelectedId,
    clearSelection: () => setSelectedId(null),
  };

  return (
    <SelectedStructureContext value={value}>{children}</SelectedStructureContext>
  );
}
