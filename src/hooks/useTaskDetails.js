import { useCallback } from 'react';
import { tasksService } from '../services/index.js';
import useAsync from './useAsync.js';

// Одна задача за id із захистом від застарілих відповідей (див. useAsync).
function useTaskDetails(taskId) {
  const load = useCallback((options) => tasksService.getTaskById(taskId, options), [taskId]);
  return useAsync(load);
}

export default useTaskDetails;
