import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import { SelectedStructureProvider } from './context/SelectedStructureContext.jsx';
import { StructuresProvider } from './context/StructuresContext.jsx';
import { TasksProvider } from './context/TasksContext.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import StructureDetailsPage from './pages/StructureDetailsPage.jsx';
import StructuresPage from './pages/StructuresPage.jsx';
import TaskCreatePage from './pages/TaskCreatePage.jsx';
import TaskEditPage from './pages/TaskEditPage.jsx';
import TasksLayout from './pages/TasksLayout.jsx';
import TasksListPage from './pages/TasksListPage.jsx';

// Дерево маршрутів. Провайдери (вибір споруди, каталог, задачі) стоять над <Routes>,
// тому їхній стан зберігається під час переходів між сторінками.
function App() {
  return (
    <SelectedStructureProvider>
      <StructuresProvider>
        <TasksProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/structures" element={<StructuresPage />} />
              <Route path="/structures/:structureId" element={<StructureDetailsPage />} />

              {/* Вкладені маршрути: TasksLayout малює <Outlet /> для дочірніх сторінок. */}
              <Route path="/tasks" element={<TasksLayout />}>
                <Route index element={<TasksListPage />} />
                <Route path="new" element={<TaskCreatePage />} />
                <Route path=":taskId/edit" element={<TaskEditPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppLayout>
        </TasksProvider>
      </StructuresProvider>
    </SelectedStructureProvider>
  );
}

export default App;
