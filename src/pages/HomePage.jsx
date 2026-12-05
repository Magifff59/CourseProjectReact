import { Link } from 'react-router';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStructures from '../hooks/useStructures.js';
import useTasks from '../hooks/useTasks.js';

const QUICK_LINKS = [
  {
    to: '/structures',
    title: 'Каталог ферм і споруд',
    text: 'Усі споруди з описом і статусом майданчика.',
  },
  {
    to: '/structures?availability=ready',
    title: 'Готові майданчики',
    text: 'Лише споруди, які можна будувати вже зараз.',
  },
  {
    to: '/structures?category=Ресурси',
    title: 'Категорія «Ресурси»',
    text: 'Споруди для видобутку та накопичення ресурсів.',
  },
  {
    to: '/tasks',
    title: 'Журнал задач',
    text: 'Заплановані будівельні роботи.',
  },
  {
    to: '/tasks/new',
    title: 'Нова задача',
    text: 'Запланувати будівництво споруди.',
  },
];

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
          {QUICK_LINKS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="quick-links__card">
                <span className="quick-links__title">
                  {item.title}
                  <span className="quick-links__arrow" aria-hidden="true">→</span>
                </span>
                <span className="quick-links__text">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

export default HomePage;
