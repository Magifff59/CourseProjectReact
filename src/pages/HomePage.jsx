import { Link } from 'react-router';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStructures from '../hooks/useStructures.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут «/» — огляд проєкту: статистика й переходи до розділів.
function HomePage() {
  const catalog = useStructures();
  const journal = useTasks();
  const { structures } = catalog;
  useDocumentTitle(APP_TITLE);

  const readyCount = structures.filter((structure) => structure.available).length;
  const stats = [
    { label: 'Споруд у каталозі', value: structures.length },
    { label: 'Майданчик готовий', value: readyCount },
    { label: 'Потрібна підготовка', value: structures.length - readyCount },
    { label: 'Задач у журналі', value: journal.tasks.length },
  ];

  const retry = () => {
    if (catalog.error) catalog.retry();
    if (journal.error) journal.retry();
  };

  return (
    <>
      <PageHeading
        title={APP_TITLE}
        lead="Журнал задач на будівництво: каталог ферм і споруд зі статусом готовності майданчика та описом того, що потрібно для побудови."
      />

      <Section id="overview" title="Швидка статистика">
        <AsyncStatus
          isLoading={catalog.isLoading || journal.isLoading}
          error={catalog.error ?? journal.error}
          onRetry={retry}
          loadingText="Завантаження статистики…"
        >
          <ul className="stats">
            {stats.map((item) => (
              <li key={item.label} className="stats__item">
                <span className="stats__value">{item.value}</span>
                <span className="stats__label">{item.label}</span>
              </li>
            ))}
          </ul>
        </AsyncStatus>
      </Section>

      <Section id="sections" title="Розділи">
        <ul className="quick-links">
          <li>
            <Link to="/structures">Каталог ферм і споруд</Link>
          </li>
          <li>
            <Link to="/structures?availability=ready">Лише споруди з готовим майданчиком</Link>
          </li>
          <li>
            <Link to="/structures?category=Ресурси">Споруди категорії «Ресурси»</Link>
          </li>
          <li>
            <Link to="/tasks">Журнал задач на будівництво</Link>
          </li>
          <li>
            <Link to="/tasks/new">Створити нову задачу</Link>
          </li>
        </ul>
      </Section>
    </>
  );
}

export default HomePage;
