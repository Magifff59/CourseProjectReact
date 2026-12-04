import { describe, expect, it } from 'vitest';
import { filterAndSortTasks } from './taskFilters.js';

const task = (id, structureId, purpose, durationHours, needsHelp, day) => ({
  id,
  structureId,
  purpose,
  durationHours,
  needsHelp,
  createdAt: `2026-11-${day}T10:00:00.000Z`,
});

const tasks = [
  task('a', 'str-1', 'Ферма заліза: платформа', 6, true, '20'),
  task('b', 'str-2', 'Поле пшениці', 2, false, '22'),
  task('c', 'str-1', 'Освітлення платформи', 3, false, '21'),
];
const ids = (options) => filterAndSortTasks(tasks, options).map((item) => item.id);

describe('filterAndSortTasks', () => {
  it('шукає за описом без урахування регістру', () => {
    expect(ids({ query: '  ПЛАТФОРМ ' })).toEqual(['c', 'a']);
  });

  it('поєднує фільтри за спорудою та напарником', () => {
    expect(ids({ structureId: 'str-1', help: 'no' })).toEqual(['c']);
  });

  it('сортує за тривалістю та датою, не змінюючи вхідний масив', () => {
    expect(ids({ sort: 'duration-asc' })).toEqual(['b', 'c', 'a']);
    expect(ids({ sort: 'oldest' })).toEqual(['a', 'c', 'b']);
    expect(tasks.map((item) => item.id)).toEqual(['a', 'b', 'c']);
  });
});
