import { useCallback } from 'react';
import { tasksService } from '../services/index.js';
import useAsync from './useAsync.js';

// Одна споруда за id. Зміна id створює нову функцію load → старий запит скасовується.
function useStructureDetails(structureId) {
  const load = useCallback(
    (options) => tasksService.getStructureById(structureId, options),
    [structureId],
  );
  return useAsync(load);
}

export default useStructureDetails;
