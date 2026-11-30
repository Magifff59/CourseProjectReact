// Каркас: головне меню. На етапі Л 1.2 роутера ще немає,
// тому пункти ведуть до секцій поточної сторінки через якорі (#...).
// У Л 2.2 посилання буде замінено на NavLink.
const defaultItems = [
  { href: '#structures', label: 'Каталог споруд' },
  { href: '#task-form', label: 'Нова задача' },
];

function MainNav({ items = defaultItems }) {
  return (
    <nav aria-label="Основна навігація" className="main-nav">
      <ul className="main-nav__list">
        {items.map((item) => (
          <li key={item.href}>
            <a className="main-nav__link" href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainNav;
