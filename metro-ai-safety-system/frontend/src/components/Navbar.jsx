function Navbar() {
  return (
    <div className="w-full bg-slate-900 px-6 py-4 flex justify-between items-center border-b border-slate-700">
      <h1 className="text-2xl font-bold text-cyan-400">
        Metro AI Safety System
      </h1>

      <div className="flex gap-4">
        <button className="bg-red-500 px-4 py-2 rounded-lg">
          Emergency
        </button>
      </div>
    </div>
  );
}

export default Navbar;