import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import LiveMonitoring from "../pages/LiveMonitoring";
import IncidentHistory from "../pages/IncidentHistory";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/monitoring" element={<LiveMonitoring />} />
      <Route path="/incidents" element={<IncidentHistory />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;