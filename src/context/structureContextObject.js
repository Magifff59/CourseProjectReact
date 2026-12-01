import { createContext } from 'react';

// Контекст спільного вибору споруди. Зберігається лише `selectedId`:
// сам об'єкт споруди виводиться з id під час рендеру (єдине джерело істини).
export const SelectedStructureContext = createContext(null);