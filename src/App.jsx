import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import BrokerDashboard from './pages/BrokerDashboard';
import ClientPortal from './pages/ClientPortal';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Default redirect to dashboard */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Core Routes */}
        <Route path="dashboard" element={<BrokerDashboard />} />
        <Route path="clients" element={<ClientPortal />} />
        {/* Reuse Client Portal for Policies/Claims for now, or use specific tabs if implemented */}
        <Route path="policies" element={<ClientPortal initialTab="policies" />} />
        <Route path="claims" element={<ClientPortal initialTab="claims" />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
}

export default App;
