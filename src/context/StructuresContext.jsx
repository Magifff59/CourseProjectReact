import useAsync from '../hooks/useAsync.js';
import { tasksService } from '../services/index.js';
import { StructuresContext } from './structuresContextObject.js';

const loadStructures = (options) => tasksService.getStructures(options);

// Каталог завантажується один раз і спільний для всіх сторінок.
export function StructuresProvider({ children }) {
  const { data, error, isLoading, retry } = useAsync(loadStructures);
  const value = { structures: data ?? [], error, isLoading, retry };

  return <StructuresContext value={value}>{children}</StructuresContext>;
}
