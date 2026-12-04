import { useParams } from 'react-router';
import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStructureDetails from '../hooks/useStructureDetails.js';
import useTasks from '../hooks/useTasks.js';

// Маршрут /structures/:structureId — деталі однієї споруди, завантаженої за id.
function StructureDetailsPage() {
  const { structureId } = useParams();
  const { data: structure, isLoading, error, retry } = useStructureDetails(structureId);
  const journal = useTasks();

  let title = structure?.name ?? 'Деталі споруди';
  if (!isLoading && !error && !structure) title = 'Споруду не знайдено';
  useDocumentTitle(`${title} — ${APP_TITLE}`);

  const relatedTasksCount = journal.tasks.filter((task) => task.structureId === structureId).length;
  let tasksInfo = relatedTasksCount;
  if (journal.isLoading) tasksInfo = 'Завантаження…';
  if (journal.error) tasksInfo = 'Дані недоступні';

  return (
    <>
      <PageHeading title={title} lead={structure ? `Категорія: ${structure.category}` : ''} />

      <AsyncStatus
        isLoading={isLoading}
        error={error}
        onRetry={retry}
        loadingText="Завантаження споруди…"
      >
        {structure ? (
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
              <dd>{tasksInfo}</dd>
            </dl>

            <div className="page-actions">
              <LinkButton to={`/tasks/new?structureId=${encodeURIComponent(structure.id)}`}>
                Створити задачу для цієї споруди
              </LinkButton>
              <LinkButton to="/structures" variant="secondary">
                До каталогу
              </LinkButton>
            </div>
          </Section>
        ) : (
          <EmptyState title={`Споруди з ідентифікатором «${structureId}» немає в каталозі`}>
            <LinkButton to="/structures" variant="secondary">
              До каталогу
            </LinkButton>
          </EmptyState>
        )}
      </AsyncStatus>
    </>
  );
}

export default StructureDetailsPage;
