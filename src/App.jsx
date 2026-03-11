import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import ProductCategoryPage from './pages/ProductCategoryPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import B2BProposalPage from './pages/B2BProposalPage.jsx';
import TelegramMonitorPage from './pages/TelegramMonitorPage.jsx';
import AiLogsPage from './pages/AiLogsPage.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="ai-categories" element={<ProductCategoryPage />} />
        <Route path="b2b-proposals" element={<B2BProposalPage />} />
        <Route path="telegram-monitor" element={<TelegramMonitorPage />} />
        <Route path="ai-logs" element={<AiLogsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;

