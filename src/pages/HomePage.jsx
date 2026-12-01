import { useState } from 'react';
import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import StructureFilters from '../components/structures/StructureFilters.jsx';
import StructureList from '../components/structures/StructureList.jsx';
import TaskDraftForm from '../components/tasks/TaskDraftForm.jsx';
import TaskDraftSummary from '../components/tasks/TaskDraftSummary.jsx';
import { structures } from '../data/structures.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useSelectedStructure from '../hooks/useSelectedStructure.js';
import useStructureFilters from '../hooks/useStructureFilters.js';

const APP_TITLE = 'Довідник ферм і споруд Minecraft';
const initialDraft = { purpose: '', durationHours: '1', needsHelp: false };

// Сторінка — «розумний» компонент: тримає стан чернетки та з'єднує хуки.
function HomePage() {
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
  const [draft, setDraft] = useState(initialDraft);

  // Похідні дані — обчислюються під час рендеру, не зберігаються в state.
  const selectedStructure = structures.find((item) => item.id === selectedId) ?? null;
  // Один рядок для <h1> сторінки і для document.title.
  const pageTitle = selectedStructure
    ? `${selectedStructure.name} — ${APP_TITLE}`
    : APP_TITLE;

  useDocumentTitle(pageTitle);

  // Повторний клік на вже обраній споруді знімає вибір.
  const handleCatalogSelect = (id) => {
    if (id === selectedId) {
      clearSelection();
    } else {
      selectStructure(id);
    }
  };

  const handleFormSelect = (id) => {
    if (id) {
      selectStructure(id);
    } else {
      clearSelection();
    }
  };

  // Функціональне оновлення: новий об'єкт, попередній не мутується.
  const handleDraftChange = (name, value) => {
    setDraft((previous) => ({ ...previous, [name]: value }));
  };

  const handleDraftReset = () => {
    setDraft(initialDraft);
    clearSelection();
  };

  return (
    <>
      <PageHeading
        title={pageTitle}
        lead="Журнал задач на будівництво: каталог ферм і споруд зі статусом готовності майданчика та описом того, що потрібно для побудови."
      />

      <Section id="structures" title="Каталог споруд" count={filteredStructures.length}>
        <StructureFilters
          categories={categories}
          category={category}
          availability={availability}
          onCategoryChange={setCategory}
          onAvailabilityChange={setAvailability}
          onReset={resetFilters}
        />
        <StructureList
          structures={filteredStructures}
          selectedId={selectedId}
          onSelect={handleCatalogSelect}
          emptyTitle="За обраними фільтрами споруд не знайдено"
        />
      </Section>

      <Section id="task-form" title="Нова задача на будівництво (чернетка)">
        <div className="draft-layout">
          <TaskDraftForm
            structures={structures}
            selectedId={selectedId}
            values={draft}
            onSelectStructure={handleFormSelect}
            onChange={handleDraftChange}
            onReset={handleDraftReset}
          />
          <TaskDraftSummary structure={selectedStructure} draft={draft} />
        </div>
      </Section>
    </>
  );
}

export default HomePage;
