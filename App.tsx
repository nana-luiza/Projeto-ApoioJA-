
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ReportPage from './pages/ReportPage';
import ChatPage from './pages/ChatPage';
import MapPage from './pages/MapPage';
import Header from './components/Header';

const AppContent: React.FC = () => {
    const location = useLocation();
    const showHeader = location.pathname !== '/';

    return (
        <>
            {showHeader && <Header />}
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/denuncia" element={<ReportPage />} />
                    <Route path="/chat" element={<ChatPage />} />
                    <Route path="/mapa" element={<MapPage />} />
                </Routes>
            </main>
        </>
    );
};

const App: React.FC = () => {
  return (
    <HashRouter>
        <AppContent />
    </HashRouter>
  );
};

export default App;
