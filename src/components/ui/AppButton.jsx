// Спільний UI-компонент: кнопка застосунку.
// Додаткові атрибути (aria-*, title тощо) передаються через `...rest`.
function AppButton({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`app-button app-button--${variant}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export default AppButton;
