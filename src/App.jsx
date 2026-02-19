import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PricePredictor from './pages/PricePredictor';
import RiskAnalyzer from './pages/RiskAnalyzer';
import ROIOptimizer from './pages/ROIOptimizer';
import LeadIntelligence from './pages/LeadIntelligence';
import LegalScanner from './pages/LegalScanner';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/price-predictor" element={<PricePredictor />} />
        <Route path="/risk-analyzer" element={<RiskAnalyzer />} />
        <Route path="/roi-optimizer" element={<ROIOptimizer />} />
        <Route path="/lead-intelligence" element={<LeadIntelligence />} />
        <Route path="/legal-scanner" element={<LegalScanner />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}
