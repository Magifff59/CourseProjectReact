import { useEffect, useRef, useState } from 'react';
import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';
import { toTaskPayload, validateTask } from '../../utils/validateTask.js';
import TaskDraftSummary from './TaskDraftSummary.jsx';

const emptyValues = { structureId: '', purpose: '', durationHours: '1', needsHelp: false };

// Порядок полів (для фокусу на першій помилці) і їхні id.
const FIELD_ORDER = ['structureId', 'purpose', 'durationHours', 'needsHelp'];
const FIELD_IDS = {
  structureId: 'task-structure',
  purpose: 'task-purpose',
  durationHours: 'task-duration',
  needsHelp: 'task-needs-help',
};

// Спільна керована форма: створення та редагування.
// `onSubmit(payload)` повертає Promise; `onSaved` викликається після успіху.
// Під час запиту форма заблокована, а при помилці введені значення залишаються.
function TaskForm({
  structures = [],
  initialValues = emptyValues,
  submitLabel = 'Зберегти задачу',
  onSubmit,
  onSaved,
  onCancel,
}) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // ref блокує повторну відправку ще до перемальовування кнопки.
  const submittingRef = useRef(false);
  // Якщо користувач пішов зі сторінки під час запиту, onSaved не викликається.
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const errors = validateTask(values, structures);

  // Помилка видима після втрати фокуса поля або після спроби відправки.
  const isVisible = (name) =>
    submitAttempted || Boolean(touched[name]) || (name === 'needsHelp' && Boolean(touched.durationHours));
  const errorFor = (name) => (isVisible(name) ? (errors[name] ?? '') : '');

  const describedBy = (name) => {
    const id = FIELD_IDS[name];
    return errorFor(name) ? `${id}-hint ${id}-error` : `${id}-hint`;
  };

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) {
      return;
    }
    setSubmitAttempted(true);

    const firstInvalid = FIELD_ORDER.find((name) => errors[name]);
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(toTaskPayload(values));
      if (mountedRef.current) {
        onSaved?.();
      }
    } catch (error) {
      // values не очищаються: чернетка зберігається для повторної спроби.
      setSubmitError(error.message);
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setTouched({});
    setSubmitAttempted(false);
    setSubmitError('');
  };

  const selectedStructure = structures.find((item) => item.id === values.structureId) ?? null;

  return (
    <div className="draft-layout">
      <form
        className="task-form"
        noValidate
        aria-label="Форма задачі на будівництво"
        aria-busy={isSubmitting}
        onSubmit={handleSubmit}
      >
        <fieldset className="task-form__fields" disabled={isSubmitting}>
          <FormField
            id="task-structure"
            label="Споруда"
            required
            hint="Можна обрати тут, кнопкою «Обрати» в каталозі або зі сторінки деталей споруди."
            error={errorFor('structureId')}
          >
            <select
              id="task-structure"
              name="structureId"
              className="form-control"
              value={values.structureId}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errorFor('structureId'))}
              aria-describedby={describedBy('structureId')}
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
            error={errorFor('purpose')}
          >
            <textarea
              id="task-purpose"
              name="purpose"
              className="form-control"
              rows={3}
              value={values.purpose}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errorFor('purpose'))}
              aria-describedby={describedBy('purpose')}
            />
          </FormField>

          <FormField
            id="task-duration"
            label="Тривалість, годин"
            required
            hint="Ціле число від 1 до 8."
            error={errorFor('durationHours')}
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
              onBlur={handleBlur}
              aria-invalid={Boolean(errorFor('durationHours'))}
              aria-describedby={describedBy('durationHours')}
            />
          </FormField>

          <FormField
            id="task-needs-help"
            label="Потрібен напарник"
            inline
            hint="Для задач тривалістю понад 4 години допомога напарника обов’язкова."
            error={errorFor('needsHelp')}
          >
            <input
              id="task-needs-help"
              name="needsHelp"
              type="checkbox"
              checked={values.needsHelp}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errorFor('needsHelp'))}
              aria-describedby={describedBy('needsHelp')}
            />
          </FormField>
        </fieldset>

        {submitError ? (
          <p className="error-message" role="alert">
            {submitError} Введені дані збережено у формі.
          </p>
        ) : null}

        <div className="task-form__actions">
          <div className="task-form__buttons">
            <AppButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Збереження...' : submitLabel}
            </AppButton>
            <AppButton variant="secondary" onClick={handleReset} disabled={isSubmitting}>
              Скинути зміни
            </AppButton>
            {onCancel ? (
              <AppButton variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                Скасувати
              </AppButton>
            ) : null}
          </div>
        </div>
      </form>

      <TaskDraftSummary structure={selectedStructure} draft={values} />
    </div>
  );
}

export default TaskForm;
