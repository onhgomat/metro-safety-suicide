function IncidentTable() {
  const incidents = [
    {
      id: 1,
      station: "Dumdum",
      risk: "HIGH",
      time: "10:40 PM",
    },
    {
      id: 2,
      station: "Park Street",
      risk: "MEDIUM",
      time: "9:15 PM",
    },
  ];

  return (
    <div className="bg-slate-800 p-5 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">
        Recent Incidents
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th>ID</th>
            <th>Station</th>
            <th>Risk</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {incidents.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.station}</td>
              <td>{item.risk}</td>
              <td>{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IncidentTable;