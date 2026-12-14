import { useEffect, useId, useMemo, useRef, useState } from 'react'

export default function SearchableSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Search…',
  required = false,
  error,
  disabled = false,
}) {
  const listId = useId()
  const rootRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const selected = options.find((o) => o.value === value)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return options
    return options.filter((o) => o.label.toLowerCase().includes(q))
  }, [options, query])

  useEffect(() => {
    function onDocClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  useEffect(() => {
    if (!open) setQuery(selected?.label ?? '')
  }, [open, selected])

  const inputId = id || `select-${listId}`

  return (
    <div className={`field searchable-select ${open ? 'is-open' : ''}`} ref={rootRef}>
      {label ? (
        <label htmlFor={inputId}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
      ) : null}
      <div className="searchable-select-control">
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${listId}-listbox`}
          aria-autocomplete="list"
          aria-invalid={Boolean(error)}
          placeholder={placeholder}
          disabled={disabled}
          value={open ? query : (selected?.label ?? '')}
          onChange={(e) => {
            setQuery(e.target.value)
            if (!open) setOpen(true)
          }}
          onFocus={() => setOpen(true)}
        />
        <button
          type="button"
          className="searchable-select-chevron"
          aria-label={open ? 'Close list' : 'Open list'}
          disabled={disabled}
          onClick={() => setOpen((v) => !v)}
        >
          ▾
        </button>
      </div>
      {open ? (
        <ul
          id={`${listId}-listbox`}
          className="searchable-select-list"
          role="listbox"
        >
          {filtered.length === 0 ? (
            <li className="searchable-select-empty">No matches</li>
          ) : (
            filtered.map((opt) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={opt.value === value}
                className={opt.value === value ? 'is-selected' : ''}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(opt.value)
                  setQuery(opt.label)
                  setOpen(false)
                }}
              >
                {opt.label}
              </li>
            ))
          )}
        </ul>
      ) : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}