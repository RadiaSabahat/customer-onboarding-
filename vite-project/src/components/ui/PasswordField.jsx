import { useState } from 'react'

export default function PasswordField({
  id,
  label,
  error,
  hint,
  success,
  required = false,
  showStrength = false,
  strengthLabel = '',
  requirements = [],
  className = '',
  value,
  ...inputProps
}) {
  const [visible, setVisible] = useState(false)
  const inputId = id || label?.replace(/\s+/g, '-').toLowerCase()

  return (
    <div className={`field password-field ${className}`.trim()}>
      {label ? (
        <label htmlFor={inputId}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
      ) : null}
      <div className="password-input-wrap">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          value={value}
          autoComplete={inputProps.autoComplete}
          placeholder={inputProps.placeholder}
          onChange={inputProps.onChange}
          onBlur={inputProps.onBlur}
          name={inputProps.name}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {showStrength && value ? (
        <p className={`password-strength strength-${strengthLabel.toLowerCase()}`}>
          Strength: <strong>{strengthLabel}</strong>
        </p>
      ) : null}
      {showStrength && requirements.length > 0 ? (
        <ul className="password-requirements">
          {requirements.map((req) => (
            <li key={req.id} className={req.met ? 'met' : 'unmet'}>
              {req.met ? '✓' : '○'} {req.label}
            </li>
          ))}
        </ul>
      ) : null}
      {success && !error ? <p className="field-success">{success}</p> : null}
      {hint && !error ? <p className="field-hint">{hint}</p> : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}