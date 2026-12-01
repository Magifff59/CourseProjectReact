import { Link } from 'react-router';

// Спільний UI-компонент: посилання клієнтської маршрутизації з виглядом кнопки.
// Це саме <a> (через Link), а не <button>: перехід за адресою — навігація, не дія.
// Додаткові атрибути (aria-label, state тощо) передаються через `...rest`.
function LinkButton({ to, children, variant = 'primary', ...rest }) {
  return (
    <Link to={to} className={`app-button app-button--${variant} link-button`} {...rest}>
      {children}
    </Link>
  );
}

export default LinkButton;
