import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { TopControlBar } from './components/layout/TopControlBar';
import { PresentationPage } from './pages/PresentationPage';
import { StandaloneDashboard } from './pages/StandaloneDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-porcelain-50 text-slate-900 dark:bg-obsidian-950 dark:text-slate-100 transition-colors duration-200">
          <TopControlBar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<StandaloneDashboard />} />
              <Route path="/presentation" element={<PresentationPage />} />
              <Route path="/slides" element={<Navigate to="/presentation" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
