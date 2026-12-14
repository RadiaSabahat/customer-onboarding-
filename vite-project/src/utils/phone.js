import { parsePhoneNumberFromString, isValidPhoneNumber } from 'libphonenumber-js'

export function formatToE164(nationalNumber, countryCode, dialCodeOverride) {
  const digits = String(nationalNumber ?? '').replace(/\D/g, '')
  if (!digits) return null

  if (dialCodeOverride) {
    const dialDigits = dialCodeOverride.replace(/\D/g, '')
    const combined = `+${dialDigits}${digits}`
    const parsed = parsePhoneNumberFromString(combined)
    if (parsed?.isValid()) return parsed.format('E.164')
  }

  if (countryCode) {
    const parsed = parsePhoneNumberFromString(digits, countryCode)
    if (parsed?.isValid()) return parsed.format('E.164')
  }

  return null
}

export function isValidPhone(nationalNumber, countryCode, dialCodeOverride) {
  const e164 = formatToE164(nationalNumber, countryCode, dialCodeOverride)
  if (!e164) return false
  return isValidPhoneNumber(e164)
}