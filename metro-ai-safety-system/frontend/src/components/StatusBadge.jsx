function StatusBadge({ status }) {
  return (
    <span className="bg-green-500 px-3 py-1 rounded-full text-sm">
      {status}
    </span>
  );
}

export default StatusBadge;