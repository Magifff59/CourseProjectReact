import Section from '../components/ui/Section.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import { structures } from '../data/structures.js';
import { tasks } from '../data/tasks.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Індексний маршрут /tasks: список запланованих задач.
// Пошук, фільтри й сортування списку — Л 3.1.
function TasksListPage() {
  useDocumentTitle(`Журнал задач — ${APP_TITLE}`);

  return (
    <Section id="tasks-list" title="Заплановані задачі" count={tasks.length}>
      <TaskList tasks={tasks} structures={structures} />
    </Section>
  );
}

export default TasksListPage;
