import { useParams } from 'react-router';
import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /structures/:structureId — деталі однієї споруди.
function StructureDetailsPage() {
  const { structureId } = useParams();
  const { tasks } = useTasks();
  const structure = structures.find((item) => item.id === structureId) ?? null;

  useDocumentTitle(
    structure ? `${structure.name} — ${APP_TITLE}` : `Споруду не знайдено — ${APP_TITLE}`,
  );

  if (!structure) {
    return (
      <>
        <PageHeading title="Споруду не знайдено" />
        <EmptyState title={`Споруди з ідентифікатором «${structureId}» немає в каталозі`}>
          <LinkButton to="/structures" variant="secondary">
            До каталогу
          </LinkButton>
        </EmptyState>
      </>
    );
  }

  const relatedTasksCount = tasks.filter((task) => task.structureId === structure.id).length;

  return (
    <>
      <PageHeading title={structure.name} lead={`Категорія: ${structure.category}`} />

      <Section id="structure-details" title="Опис і статус">
        <dl className="details-list">
          <dt>Готовність майданчика</dt>
          <dd>
            <StatusBadge tone={structure.available ? 'ready' : 'pending'}>
              {structure.available ? 'Майданчик готовий' : 'Потрібна підготовка'}
            </StatusBadge>
          </dd>

          <dt>Опис і потрібні блоки</dt>
          <dd>{structure.description}</dd>

          <dt>Задач у журналі</dt>
          <dd>{relatedTasksCount}</dd>
        </dl>

        <div className="page-actions">
          {/* Споруда передається в форму через query-параметр: працює й після оновлення сторінки. */}
          <LinkButton to={`/tasks/new?structureId=${encodeURIComponent(structure.id)}`}>
            Створити задачу для цієї споруди
          </LinkButton>
          <LinkButton to="/structures" variant="secondary">
            До каталогу
          </LinkButton>
        </div>
      </Section>
    </>
  );
}

export default StructureDetailsPage;
