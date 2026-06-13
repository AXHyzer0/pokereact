import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import PokedexPage from './pages/PokedexPage';
import ItemsPage from './pages/ItemsPage';
import MovesPage from './pages/MovesPage';
import TeamBuilderPage from './pages/TeamBuilderPage';
import './styles/global.css';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('pokedex');

  const renderPage = () => {
    switch (currentPage) {
      case 'pokedex':
        return <PokedexPage />;
      case 'items':
        return <ItemsPage />;
      case 'moves':
        return <MovesPage />;
      case 'team':
        return <TeamBuilderPage />;
      default:
        return <PokedexPage />;
    }
  };

  return (
    <>
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
