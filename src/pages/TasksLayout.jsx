import { NavLink, Outlet } from 'react-router';
import AppButton from '../components/ui/AppButton.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import useTasks from '../hooks/useTasks.js';

// Батьківський маршрут розділу /tasks: спільний заголовок, підменю й область сповіщень,
// а вміст дочірнього маршруту підставляється в <Outlet />.
function TasksLayout() {
  const { notice, dismissNotice } = useTasks();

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

      {/* Контейнер role="status" є в DOM завжди: скрінрідер озвучує зміну його вмісту. */}
      <div className="notice-region" role="status">
        {notice ? (
          <p className="notice">
            <span>{notice.message}</span>
            <AppButton variant="secondary" onClick={dismissNotice}>
              Закрити
            </AppButton>
          </p>
        ) : null}
      </div>

      <Outlet />
    </>
  );
}

export default TasksLayout;
