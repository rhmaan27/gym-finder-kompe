
export default function ActiveFilters({
  chips,
  onReset,
  compact = false,
}) {
  if (chips.length === 0) return null

  return (
    <div
      className={`
        flex min-w-0 flex-wrap items-center
        ${compact ? 'mt-0 gap-1.5' : 'mt-5 gap-2'}
      `}
    >
      <span
        className={`
          shrink-0 text-slate-500
          ${compact ? 'text-[11px]' : 'text-xs'}
        `}
      >
        Filter aktif
      </span>

      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Hapus filter ${chip.label}`}
          className={`
            inline-flex shrink-0 items-center gap-1.5
            rounded-full
            bg-slate-100
            text-navy
            transition-colors
            hover:bg-slate-200
            ${compact ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1 text-xs'}
          `}
        >
          {chip.label}

          <span
            aria-hidden="true"
            className="text-slate-400"
          >
            ×
          </span>
        </button>
      ))}

      <button
        type="button"
        onClick={onReset}
        className={`
          shrink-0 text-sky-800
          transition-colors hover:underline
          ${compact ? 'ml-1 text-[10px]' : 'ml-1 text-xs'}
        `}
      >
        Atur ulang
      </button>
    </div>
  )
}
