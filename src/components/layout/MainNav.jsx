import { NavLink } from 'react-router';

// Каркас: головне меню. NavLink сам визначає активний пункт за поточною адресою
// і додає йому aria-current="page" (стилі — за селектором [aria-current='page']).
// `end` потрібен для «/»: без нього пункт був би активним на всіх сторінках.
const defaultItems = [
  { to: '/', label: 'Головна', end: true },
  { to: '/structures', label: 'Каталог споруд' },
  { to: '/tasks', label: 'Журнал задач' },
];

function MainNav({ items = defaultItems }) {
  return (
    <nav aria-label="Основна навігація" className="main-nav">
      <ul className="main-nav__list">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink className="main-nav__link" to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainNav;
