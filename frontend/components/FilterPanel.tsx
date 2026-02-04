export default function FilterPanel() {
  return (
    <div className="glass rounded-3xl border border-white/10 p-6">
      <h3 className="text-lg font-semibold">Filtres</h3>
      <div className="mt-4 space-y-4">
        <div>
          <label className="text-xs text-white/60">Prix min / max</label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <input
              className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm"
              placeholder="20€"
            />
            <input
              className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm"
              placeholder="200€"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-white/60">Marque</label>
          <input
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm"
            placeholder="Nike, APC, Jacquemus"
          />
        </div>
        <div>
          <label className="text-xs text-white/60">Taille</label>
          <input
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm"
            placeholder="S, M, 42"
          />
        </div>
        <div>
          <label className="text-xs text-white/60">Tri</label>
          <select className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm">
            <option>Plus récent</option>
            <option>Moins cher</option>
          </select>
        </div>
        <button className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
          Appliquer les filtres
        </button>
      </div>
    </div>
  );
}
