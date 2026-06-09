function AlertCard({ title, level }) {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl border border-red-500">
      <h2 className="text-lg font-bold">{title}</h2>

      <p className="text-red-400 mt-2">
        Risk Level: {level}
      </p>
    </div>
  );
}

export default AlertCard;