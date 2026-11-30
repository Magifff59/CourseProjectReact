import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';

// Керована панель фільтрів: значення й обробники приходять через props
// (стан піднято до сторінки, де викликається useStructureFilters).
function StructureFilters({
  categories = [],
  category,
  availability,
  onCategoryChange,
  onAvailabilityChange,
  onReset,
}) {
  return (
    <div className="filters" role="group" aria-label="Фільтри каталогу">
      <FormField id="filter-category" label="Категорія">
        <select
          id="filter-category"
          className="form-control"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Усі категорії</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="filter-availability" label="Готовність майданчика">
        <select
          id="filter-availability"
          className="form-control"
          value={availability}
          onChange={(event) => onAvailabilityChange(event.target.value)}
        >
          <option value="all">Будь-яка</option>
          <option value="ready">Майданчик готовий</option>
          <option value="pending">Потрібна підготовка</option>
        </select>
      </FormField>

      <AppButton variant="secondary" onClick={onReset}>
        Скинути фільтри
      </AppButton>
    </div>
  );
}

export default StructureFilters;
