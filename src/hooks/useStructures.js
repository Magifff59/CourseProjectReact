import { useContext } from 'react';
import { StructuresContext } from '../context/structuresContextObject.js';

function useStructures() {
  const context = useContext(StructuresContext);
  if (context === null) {
    throw new Error('useStructures має використовуватися всередині StructuresProvider');
  }
  return context;
}

export default useStructures;
