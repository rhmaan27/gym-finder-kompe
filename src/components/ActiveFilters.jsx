export default function ActiveFilters({ chips, onReset }) {
  if (chips.length === 0) return null

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="text-xs text-slate-500">Filter aktif</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Hapus filter ${chip.label}`}
          className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs text-navy transition hover:bg-slate-200"
        >
          {chip.label}
          <span aria-hidden="true" className="text-slate-400">×</span>
        </button>
      ))}
      <button type="button" onClick={onReset} className="ml-1 text-xs text-sky-800 hover:underline">
        Atur ulang
      </button>
    </div>
  )
}