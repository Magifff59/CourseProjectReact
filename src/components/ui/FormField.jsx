// Спільний UI-компонент: обгортка поля форми (підпис + елемент керування + підказка).
// Елемент керування передається через `children`. Він має отримати
// id={id} та aria-describedby={`${id}-hint`}, щоб підпис і підказка
// були програмно пов’язані з полем.
function FormField({ id, label, hint = '', required = false, inline = false, children }) {
  const labelElement = (
    <label htmlFor={id} className="form-field__label">
      {label}
      {required ? (
        <span className="form-field__required" aria-hidden="true">
          {' '}
          *
        </span>
      ) : null}
    </label>
  );

  return (
    <div className={inline ? 'form-field form-field--inline' : 'form-field'}>
      {inline ? (
        <>
          {children}
          {labelElement}
        </>
      ) : (
        <>
          {labelElement}
          {children}
        </>
      )}
      {hint ? (
        <p id={`${id}-hint`} className="form-field__hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default FormField;
