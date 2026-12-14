export default function CheckboxField({ id, label, checked, onChange, error, required = false }) {
  const inputId = id || 'checkbox-field'

  return (
    <div className={`field checkbox-field ${error ? 'has-error' : ''}`}>
      <label className="checkbox-label" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          required={required}
        />
        <span className="checkbox-label-text">{label}</span>
      </label>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}