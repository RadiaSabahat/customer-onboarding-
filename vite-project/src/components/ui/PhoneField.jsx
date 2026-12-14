import SearchableSelect from './SearchableSelect.jsx'
import { getCountryOptions } from '../../data/countries.js'

const dialOptions = getCountryOptions().map((c) => ({
  value: `${c.value}|${c.dialCode}`,
  label: `${c.dialCode} (${c.label})`,
}))

export default function PhoneField({
  label = 'Contact number',
  nationalValue,
  onNationalChange,
  phoneCountryKey,
  onPhoneCountryKeyChange,
  error,
  required = true,
}) {
  return (
    <div className="phone-field-group">
      <div className="phone-field-row">
        <div className="phone-dial">
          <SearchableSelect
            id="phone-dial"
            label="Country code"
            options={dialOptions}
            value={phoneCountryKey}
            onChange={onPhoneCountryKeyChange}
            placeholder="Search country code…"
            required={required}
          />
        </div>
        <div className="field phone-national">
          <label htmlFor="phone-national">
            {label}
            {required ? <span aria-hidden="true"> *</span> : null}
          </label>
          <input
            id="phone-national"
            type="tel"
            inputMode="tel"
            placeholder="Enter your contact number"
            aria-invalid={Boolean(error)}
            value={nationalValue}
            onChange={(e) => onNationalChange(e.target.value)}
          />
        </div>
      </div>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}