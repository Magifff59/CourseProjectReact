import AsyncStatus from '../components/ui/AsyncStatus.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import StructureFilters from '../components/structures/StructureFilters.jsx';
import StructureList from '../components/structures/StructureList.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useSelectedStructure from '../hooks/useSelectedStructure.js';
import useStructureFilters from '../hooks/useStructureFilters.js';
import useStructures from '../hooks/useStructures.js';

// Маршрут /structures — каталог. Фільтри живуть в URL, дані надає сервісний шар.
function StructuresPage() {
  const { structures, isLoading, error, retry } = useStructures();
  const { selectedId, selectStructure, clearSelection } = useSelectedStructure();
  const {
    category,
    availability,
    categories,
    filteredStructures,
    setCategory,
    setAvailability,
    resetFilters,
  } = useStructureFilters(structures);

  const selectedStructure = structures.find((item) => item.id === selectedId) ?? null;

  useDocumentTitle(
    selectedStructure
      ? `${selectedStructure.name} — ${APP_TITLE}`
      : `Каталог споруд — ${APP_TITLE}`,
  );

  // Повторний клік на вже обраній споруді знімає вибір.
  const handleCatalogSelect = (id) => {
    if (id === selectedId) {
      clearSelection();
    } else {
      selectStructure(id);
    }
  };

  return (
    <>
      <PageHeading
        title="Каталог ферм і споруд"
        lead="Оберіть споруду, щоб підставити її в нову задачу, або відкрийте сторінку деталей."
      />

      <Section
        id="structures"
        title="Споруди"
        count={isLoading || error ? undefined : filteredStructures.length}
      >
        <AsyncStatus
          isLoading={isLoading}
          error={error}
          onRetry={retry}
          loadingText="Завантаження каталогу…"
        >
          <StructureFilters
            categories={categories}
            category={category}
            availability={availability}
            onCategoryChange={setCategory}
            onAvailabilityChange={setAvailability}
            onReset={resetFilters}
          />

          {selectedStructure ? (
            <p className="selection-note">
              Обрано: <strong>{selectedStructure.name}</strong>{' '}
              <LinkButton to="/tasks/new" variant="secondary">
                Створити задачу для обраної
              </LinkButton>
            </p>
          ) : null}

          <StructureList
            structures={filteredStructures}
            selectedId={selectedId}
            onSelect={handleCatalogSelect}
            emptyTitle="За обраними фільтрами споруд не знайдено"
          />
        </AsyncStatus>
      </Section>
    </>
  );
}

export default StructuresPage;
