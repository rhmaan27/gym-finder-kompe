import { useRef } from 'react'
import { CheckChip } from './FilterUI'

// Kotak cari yang dipakai di desktop (FilterBar) dan mobile (FilterPanel).
// text-base di bawah lg mencegah iOS memperbesar halaman saat input difokuskan.
export function SearchBox({
  value,
  onChange,
  label,
  placeholder,
  autoFocus = false,
}) {
  const inputRef = useRef(null)

  const onKeyDown = (e) => {
    // Esc pertama menghapus pencarian; Esc kedua baru menutup panel/lembar
    if (e.key === 'Escape' && value) {
      e.preventDefault()
      e.stopPropagation()
      onChange('')
    }

    // tombol "Cari" di keyboard HP menutup keyboard supaya hasil terlihat penuh
    if (e.key === 'Enter') e.currentTarget.blur()
  }

  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors duration-300"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>

      <input
        ref={inputRef}
        type="text"
        role="searchbox"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={60}
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        aria-label={label}
        placeholder={placeholder}
        className="
          w-full rounded-xl
          border border-[var(--border)]
          bg-[var(--surface-raised)]
          py-3 pl-10 pr-11
          text-base text-[var(--text-primary)]
          outline-none
          transition-[background-color,border-color,box-shadow,color]
          duration-300
          placeholder:text-[var(--text-muted)]
          focus:border-[var(--text-muted)]
          [html[data-theme='dark']_&]:focus:ring-[#8297B1]/20
          lg:text-sm
        "
      />

      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          aria-label="Hapus pencarian"
          className="
            absolute right-1.5 top-1/2
            flex h-9 w-9 -translate-y-1/2
            items-center justify-center rounded-full
            text-[var(--text-muted)]
            transition-colors duration-200
            hover:bg-[var(--surface-hover)]
            hover:text-[var(--text-primary)]
          "
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  )
}

// Hasil dikelompokkan per kategori.
// Sengaja tanpa animasi masuk karena daftar berubah di setiap ketikan.
export function EquipmentResults({
  groups,
  total,
  term,
  selected,
  onToggle,
  onClear,
  dense = false,
}) {
  if (total === 0) {
    return (
      <div
        role="status"
        className="
          rounded-xl border border-dashed
          border-[var(--border)]
          bg-[var(--surface-raised)]
          px-4 py-8 text-center
          transition-colors duration-300
        "
      >
        <p className="break-words text-sm text-[var(--text-primary)]">
          Tidak ada alat yang cocok dengan “{term}”.
        </p>

        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          Coba kata lain, misalnya nama otot seperti “dada”, “punggung”, atau “kaki”.
        </p>

        <button
          type="button"
          onClick={onClear}
          className="
            mt-3 text-xs font-medium
            text-[var(--text-secondary)]
            underline-offset-2
            transition-colors
            hover:text-[var(--text-primary)]
            hover:underline
          "
        >
          Hapus pencarian
        </button>
      </div>
    )
  }

  return (
    <div>
      <p
        role="status"
        className="text-xs text-[var(--text-secondary)]"
      >
        {total} alat ditemukan
      </p>

      <div className="mt-3 space-y-4">
        {groups.map((g) => (
          <section key={g.title}>
            <h4 className="
              mb-2 text-[11px] font-medium uppercase
              tracking-wider text-[var(--text-muted)]
            ">
              {[g.title, g.subtitle].filter(Boolean).join(' · ')}
            </h4>

            <div className={`flex flex-wrap ${dense ? 'gap-1.5' : 'gap-2'}`}>
              {g.items.map((item) => (
                <CheckChip
                  key={item}
                  label={item}
                  active={selected.includes(item)}
                  onClick={() => onToggle(item)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
