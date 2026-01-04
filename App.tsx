import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import CareerPage from './pages/CareerPage';
import HabitsPage from './pages/HabitsPage'; // Importar la nueva página
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="font-display bg-background-light dark:bg-background-dark text-text-main dark:text-white transition-colors duration-200">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/habits" element={<HabitsPage />} /> {/* Añadir la nueva ruta */}
        </Routes>
        <Chatbot />
      </div>
    </HashRouter>
  );
};

export default App;
