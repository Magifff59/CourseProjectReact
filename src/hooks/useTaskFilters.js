import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import {
  DEFAULT_SORT,
  HELP_VALUES,
  SORT_VALUES,
  filterAndSortTasks,
} from '../utils/taskFilters.js';

// Власний хук пошуку, фільтрації й сортування задач. Джерело істини — URL:
// ?q=...&structure=...&help=yes|no&sort=oldest|duration-asc|duration-desc.
// Некоректні значення в адресі трактуються як значення за замовчуванням.
// `visibleTasks` — похідні дані, обчислюються під час рендеру (без useEffect) і мемоїзуються.
function useTaskFilters(tasks, structures) {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const structureParam = searchParams.get('structure');
  const helpParam = searchParams.get('help');
  const sortParam = searchParams.get('sort');

  const structureId = structures.some((item) => item.id === structureParam)
    ? structureParam
    : 'all';
  const help = HELP_VALUES.includes(helpParam) ? helpParam : 'all';
  const sort = SORT_VALUES.includes(sortParam) ? sortParam : DEFAULT_SORT;

  // useMemo: filter + sort мають складність O(n log n) і зростають разом із журналом, а сторінка
  // перемальовується й без зміни цих даних (стан видалення, сповіщення). Залежності — рядки
  // та стабільний між такими рендерами масив tasks із reducer.
  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, { query, structureId, help, sort }),
    [tasks, query, structureId, help, sort],
  );
  const hasActiveFilters = query.trim() !== '' || structureId !== 'all' || help !== 'all';

  // Значення за замовчуванням видаляються з URL; replace не засмічує історію.
  const updateParam = (name, value, defaultValue) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value === defaultValue) {
          next.delete(name);
        } else {
          next.set(name, value);
        }
        return next;
      },
      { replace: true },
    );
  };

  const setQuery = (value) => updateParam('q', value, '');
  const setStructure = (value) => updateParam('structure', value, 'all');
  const setHelp = (value) => updateParam('help', value, 'all');
  const setSort = (value) => updateParam('sort', value, DEFAULT_SORT);

  // Скидаються пошук і фільтри; сортування залишається.
  const resetFilters = () => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete('q');
        next.delete('structure');
        next.delete('help');
        return next;
      },
      { replace: true },
    );
  };

  return {
    query,
    structureId,
    help,
    sort,
    visibleTasks,
    hasActiveFilters,
    setQuery,
    setStructure,
    setHelp,
    setSort,
    resetFilters,
  };
}

export default useTaskFilters;
