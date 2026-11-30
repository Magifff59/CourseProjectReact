import AppLayout from './components/layout/AppLayout.jsx';
import { SelectedStructureProvider } from './context/SelectedStructureContext.jsx';
import HomePage from './pages/HomePage.jsx';

function App() {
  return (
    <SelectedStructureProvider>
      <AppLayout>
        <HomePage />
      </AppLayout>
    </SelectedStructureProvider>
  );
}

export default App;
