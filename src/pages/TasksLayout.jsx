import { NavLink, Outlet } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';

// Батьківський маршрут розділу /tasks: спільний заголовок і підменю,
// а вміст дочірнього маршруту підставляється в <Outlet />.
function TasksLayout() {
  return (
    <>
      <PageHeading
        title="Журнал задач"
        lead="Заплановані будівельні задачі: що будуємо, скільки це займе та чи потрібен напарник."
      />
      <nav aria-label="Розділ журналу задач" className="sub-nav">
        <ul className="sub-nav__list">
          <li>
            {/* end: без нього пункт «Список» був би активним і на /tasks/new */}
            <NavLink className="sub-nav__link" to="/tasks" end>
              Список задач
            </NavLink>
          </li>
          <li>
            <NavLink className="sub-nav__link" to="/tasks/new">
              Нова задача
            </NavLink>
          </li>
        </ul>
      </nav>
      <Outlet />
    </>
  );
}

export default TasksLayout;
