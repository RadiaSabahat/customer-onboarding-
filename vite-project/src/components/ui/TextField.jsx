export default function TextField({
  id,
  label,
  error,
  hint,
  required = false,
  className = '',
  ...inputProps
}) {
  const inputId = id || label?.replace(/\s+/g, '-').toLowerCase()
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <div className={`field ${className}`.trim()}>
      {label ? (
        <label htmlFor={inputId}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
      ) : null}
      <input id={inputId} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...inputProps} />
      {hint && !error ? (
        <p id={`${inputId}-hint`} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${inputId}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}