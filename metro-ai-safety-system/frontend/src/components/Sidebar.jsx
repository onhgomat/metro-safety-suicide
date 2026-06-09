import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-950 border-r border-slate-700 p-5">
      <h2 className="text-xl font-bold text-cyan-400 mb-10">
        Control Panel
      </h2>

      <div className="flex flex-col gap-5">
        <Link to="/">Dashboard</Link>
        <Link to="/monitoring">Live Monitoring</Link>
        <Link to="/incidents">Incidents</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </div>
  );
}

export default Sidebar;