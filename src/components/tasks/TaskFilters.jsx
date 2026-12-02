import { useState } from 'react';
import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';
import { SORT_LABELS, SORT_VALUES } from '../../utils/taskFilters.js';

// Панель пошуку, фільтрів і сортування журналу. Значення фільтрів і обробники приходять
// з useTaskFilters (джерело істини — URL). Текст пошуку має власний локальний стан лише для
// того, щоб поле миттєво реагувало на введення: оновлення адреси може відбуватися із
// запізненням, і керування полем напряму з URL призводило б до втрати символів.
function TaskFilters({
  query = '',
  structureId,
  help,
  sort,
  structures = [],
  onQueryChange,
  onStructureChange,
  onHelpChange,
  onSortChange,
  onReset,
}) {
  const [searchText, setSearchText] = useState(query);

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    onQueryChange(event.target.value);
  };

  const handleReset = () => {
    setSearchText('');
    onReset();
  };

  return (
    <div className="filters" role="group" aria-label="Пошук, фільтри та сортування задач">
      <FormField id="task-search" label="Пошук за описом">
        <input
          id="task-search"
          type="search"
          className="form-control"
          value={searchText}
          onChange={handleSearchChange}
          placeholder="Наприклад: портал"
        />
      </FormField>

      <FormField id="task-filter-structure" label="Споруда">
        <select
          id="task-filter-structure"
          className="form-control"
          value={structureId}
          onChange={(event) => onStructureChange(event.target.value)}
        >
          <option value="all">Усі споруди</option>
          {structures.map((structure) => (
            <option key={structure.id} value={structure.id}>
              {structure.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="task-filter-help" label="Напарник">
        <select
          id="task-filter-help"
          className="form-control"
          value={help}
          onChange={(event) => onHelpChange(event.target.value)}
        >
          <option value="all">Будь-яка</option>
          <option value="yes">Потрібен напарник</option>
          <option value="no">Без напарника</option>
        </select>
      </FormField>

      <FormField id="task-sort" label="Сортування">
        <select
          id="task-sort"
          className="form-control"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {SORT_VALUES.map((value) => (
            <option key={value} value={value}>
              {SORT_LABELS[value]}
            </option>
          ))}
        </select>
      </FormField>

      <AppButton variant="secondary" onClick={handleReset}>
        Скинути фільтри
      </AppButton>
    </div>
  );
}

export default TaskFilters;
