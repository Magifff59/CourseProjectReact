// Чиста логіка пошуку, фільтрації та сортування задач (без React).
// Значення за замовчуванням не потрапляють в URL.
export const HELP_VALUES = ['all', 'yes', 'no'];
export const SORT_VALUES = ['newest', 'oldest', 'duration-desc', 'duration-asc'];
export const DEFAULT_SORT = 'newest';

export const SORT_LABELS = {
  newest: 'Спочатку нові',
  oldest: 'Спочатку старі',
  'duration-desc': 'Тривалість: від більшої до меншої',
  'duration-asc': 'Тривалість: від меншої до більшої',
};

const compareByCreatedAt = (a, b) => a.createdAt.localeCompare(b.createdAt);

const comparators = {
  newest: (a, b) => compareByCreatedAt(b, a),
  oldest: compareByCreatedAt,
  'duration-desc': (a, b) => b.durationHours - a.durationHours,
  'duration-asc': (a, b) => a.durationHours - b.durationHours,
};

// query — пошук за текстом опису (без урахування регістру);
// structureId — 'all' або id споруди; help — 'all' | 'yes' | 'no'; sort — одне зі SORT_VALUES.
// Повертає новий масив: вхідний не мутується (sort застосовується до копії від filter).
export function filterAndSortTasks(
  tasks,
  { query = '', structureId = 'all', help = 'all', sort = DEFAULT_SORT } = {},
) {
  const needle = query.trim().toLowerCase();
  const compare = comparators[sort] ?? comparators[DEFAULT_SORT];

  return tasks
    .filter((task) => {
      const matchesQuery = needle === '' || task.purpose.toLowerCase().includes(needle);
      const matchesStructure = structureId === 'all' || task.structureId === structureId;
      const matchesHelp = help === 'all' || (help === 'yes' ? task.needsHelp : !task.needsHelp);
      return matchesQuery && matchesStructure && matchesHelp;
    })
    .sort(compare);
}
