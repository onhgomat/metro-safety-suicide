import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CameraFeed from "../components/CameraFeed";

function LiveMonitoring() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            Live Monitoring
          </h1>

          <CameraFeed />
        </div>
      </div>
    </div>
  );
}

export default LiveMonitoring;