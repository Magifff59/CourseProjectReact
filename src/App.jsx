import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import { SelectedStructureProvider } from './context/SelectedStructureContext.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import StructureDetailsPage from './pages/StructureDetailsPage.jsx';
import StructuresPage from './pages/StructuresPage.jsx';
import TaskCreatePage from './pages/TaskCreatePage.jsx';
import TaskEditPage from './pages/TaskEditPage.jsx';
import TasksLayout from './pages/TasksLayout.jsx';
import TasksListPage from './pages/TasksListPage.jsx';

// Дерево маршрутів. Провайдер вибору стоїть над <Routes>, тому вибір споруди
// зберігається під час переходів між сторінками. Каркас (шапка + меню) спільний.
function App() {
  return (
    <SelectedStructureProvider>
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
    </SelectedStructureProvider>
  );
}

export default App;
