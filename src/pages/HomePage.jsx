import StructureList from '../components/StructureList.jsx';
import { structures } from '../data/structures.js';

// Стартова сторінка: заголовок, вступ і список споруд із локального масиву.
function HomePage() {
  return (
    <main className="page">
      <header className="page__header">
        <h1>Довідник ферм і споруд Minecraft</h1>
        <p className="page__lead">
          Журнал задач на будівництво: каталог ферм і споруд зі статусом
          готовності майданчика та описом того, що потрібно для побудови.
        </p>
      </header>

      <section aria-labelledby="structures-heading">
        <h2 id="structures-heading">
          Каталог споруд <span className="page__count">({structures.length})</span>
        </h2>
        <StructureList structures={structures} />
      </section>
    </main>
  );
}

export default HomePage;
