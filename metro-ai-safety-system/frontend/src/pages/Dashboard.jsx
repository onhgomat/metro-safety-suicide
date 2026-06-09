import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AlertCard from "../components/AlertCard";
import CameraFeed from "../components/CameraFeed";
import IncidentTable from "../components/IncidentTable";
import CrowdChart from "../components/CrowdChart";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertCard
            title="Track Intrusion Detected"
            level="HIGH"
          />

          <CameraFeed />

          <IncidentTable />

          <CrowdChart />
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;