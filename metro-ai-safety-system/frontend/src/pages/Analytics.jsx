import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CrowdChart from "../components/CrowdChart";

function Analytics() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            Analytics
          </h1>

          <CrowdChart />
        </div>
      </div>
    </div>
  );
}

export default Analytics;