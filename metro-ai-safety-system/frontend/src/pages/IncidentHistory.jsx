import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import IncidentTable from "../components/IncidentTable";

function IncidentHistory() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            Incident History
          </h1>

          <IncidentTable />
        </div>
      </div>
    </div>
  );
}

export default IncidentHistory;