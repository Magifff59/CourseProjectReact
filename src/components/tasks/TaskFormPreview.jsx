import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';

// Статичний макет форми задачі на будівництво (Л 1.2).
// Поля лише для перегляду: використано defaultValue + readOnly/disabled,
// бо стану (useState) і збереження на цьому етапі ще немає.
// noValidate вимикає браузерні підказки — власну валідацію буде додано в Л 3.1.
function TaskFormPreview({ structures = [] }) {
  return (
    <form
      className="task-form"
      noValidate
      aria-label="Макет форми задачі на будівництво"
    >
      <FormField
        id="task-structure"
        label="Споруда"
        required
        hint="Споруда з каталогу, для якої створюється задача."
      >
        <select
          id="task-structure"
          className="form-control"
          defaultValue="str-1"
          disabled
          aria-describedby="task-structure-hint"
        >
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
          className="form-control"
          rows={3}
          readOnly
          defaultValue="Підготувати майданчик і встановити воронки зі скринею для збору заліза."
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
          className="form-control"
          type="number"
          min={1}
          max={8}
          readOnly
          defaultValue={6}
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
          type="checkbox"
          defaultChecked
          disabled
          aria-describedby="task-needs-help-hint"
        />
      </FormField>

      <div className="task-form__actions">
        <AppButton type="submit" disabled>
          Зберегти задачу
        </AppButton>
        <p className="form-field__hint">
          Це статичний макет: збереження буде реалізовано в наступних роботах.
        </p>
      </div>
    </form>
  );
}

export default TaskFormPreview;
