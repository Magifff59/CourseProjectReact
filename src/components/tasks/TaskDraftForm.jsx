import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';

// Керована форма чернетки (Л 2.1): value/checked + onChange.
// Стан живе в батьківському компоненті; форма лише відображає `values` і повідомляє про зміни.
// Збереження та валідація — Л 3.1, тому submit вимкнено, а onSubmit скасовує перезавантаження.
// Л 2.2: необов'язковий `onCancel` додає кнопку «Скасувати» (програмний перехід виконує сторінка).
function TaskDraftForm({
  structures = [],
  selectedId = '',
  values,
  onSelectStructure,
  onChange,
  onReset,
  onCancel,
}) {
  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    onChange(name, type === 'checkbox' ? checked : value);
  };

  return (
    <form
      className="task-form"
      noValidate
      aria-label="Чернетка задачі на будівництво"
      onSubmit={(event) => event.preventDefault()}
    >
      <FormField
        id="task-structure"
        label="Споруда"
        required
        hint="Можна обрати тут, кнопкою «Обрати» в каталозі або зі сторінки деталей споруди."
      >
        <select
          id="task-structure"
          className="form-control"
          value={selectedId ?? ''}
          onChange={(event) => onSelectStructure(event.target.value)}
          aria-describedby="task-structure-hint"
        >
          <option value="">— Оберіть споруду —</option>
          {structures.map((structure) => (
            <option key={structure.id} value={structure.id}>
              {structure.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="task-purpose"
        label="Опис задачі"
        required
        hint="Від 10 до 500 символів."
      >
        <textarea
          id="task-purpose"
          name="purpose"
          className="form-control"
          rows={3}
          value={values.purpose}
          onChange={handleChange}
          aria-describedby="task-purpose-hint"
        />
      </FormField>

      <FormField
        id="task-duration"
        label="Тривалість, годин"
        required
        hint="Ціле число від 1 до 8."
      >
        <input
          id="task-duration"
          name="durationHours"
          className="form-control"
          type="number"
          min={1}
          max={8}
          value={values.durationHours}
          onChange={handleChange}
          aria-describedby="task-duration-hint"
        />
      </FormField>

      <FormField
        id="task-needs-help"
        label="Потрібен напарник"
        inline
        hint="Для задач тривалістю понад 4 години допомога напарника обов’язкова."
      >
        <input
          id="task-needs-help"
          name="needsHelp"
          type="checkbox"
          checked={values.needsHelp}
          onChange={handleChange}
          aria-describedby="task-needs-help-hint"
        />
      </FormField>

      <div className="task-form__actions">
        <div className="task-form__buttons">
          <AppButton type="submit" disabled>
            Зберегти задачу
          </AppButton>
          <AppButton variant="secondary" onClick={onReset}>
            Скинути чернетку
          </AppButton>
          {onCancel ? (
            <AppButton variant="secondary" onClick={onCancel}>
              Скасувати
            </AppButton>
          ) : null}
        </div>
        <p className="form-field__hint">
          Це жива чернетка: збереження та валідацію буде реалізовано в Л 3.1.
        </p>
      </div>
    </form>
  );
}

export default TaskDraftForm;
