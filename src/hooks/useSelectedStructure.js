import { useContext } from 'react';
import { SelectedStructureContext } from '../context/structureContextObject.js';

// Хук доступу до контексту з перевіркою наявності провайдера.
function useSelectedStructure() {
  const context = useContext(SelectedStructureContext);
  if (context === null) {
    throw new Error(
      'useSelectedStructure має використовуватися всередині SelectedStructureProvider',
    );
  }
  return context;
}

export default useSelectedStructure;
