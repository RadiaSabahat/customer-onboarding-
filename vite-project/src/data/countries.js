import { getCountries, getCountryCallingCode } from 'libphonenumber-js'

let cachedOptions = null

function buildCountryOptions() {
  const displayNames = new Intl.DisplayNames(['en'], { type: 'region' })
  return getCountries()
    .map((code) => {
      let dialCode = ''
      try {
        dialCode = `+${getCountryCallingCode(code)}`
      } catch {
        dialCode = ''
      }
      return {
        value: code,
        label: displayNames.of(code) || code,
        dialCode,
      }
    })
    .filter((c) => c.dialCode)
    .sort((a, b) => a.label.localeCompare(b.label))
}

export function getCountryOptions() {
  if (!cachedOptions) {
    cachedOptions = buildCountryOptions()
  }
  return cachedOptions
}

/** Heuristic default country from browser locale (e.g. en-PK → PK). */
export function suggestUserCountryCode() {
  const locale = navigator.language || 'en-US'
  const part = locale.split('-')[1]
  if (part && part.length === 2) {
    const upper = part.toUpperCase()
    if (getCountryOptions().some((c) => c.value === upper)) {
      return upper
    }
  }
  return 'US'
}

export function getDialCodeForCountry(countryCode) {
  const match = getCountryOptions().find((c) => c.value === countryCode)
  return match?.dialCode ?? '+1'
}