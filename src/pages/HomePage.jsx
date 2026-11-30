import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import StructureList from '../components/structures/StructureList.jsx';
import TaskFormPreview from '../components/tasks/TaskFormPreview.jsx';
import { structures } from '../data/structures.js';

// Стартова сторінка: складається з готових компонентів, власної розмітки майже немає.
function HomePage() {
  return (
    <>
      <PageHeading
        title="Довідник ферм і споруд Minecraft"
        lead="Журнал задач на будівництво: каталог ферм і споруд зі статусом готовності майданчика та описом того, що потрібно для побудови."
      />

      <Section id="structures" title="Каталог споруд" count={structures.length}>
        <StructureList structures={structures} />
      </Section>

      <Section id="task-form" title="Нова задача на будівництво (макет)">
        <TaskFormPreview structures={structures} />
      </Section>
    </>
  );
}

export default HomePage;
