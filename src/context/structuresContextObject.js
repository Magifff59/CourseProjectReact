import { createContext } from 'react';

// Контекст каталогу споруд: { structures, isLoading, error, retry }.
export const StructuresContext = createContext(null);
