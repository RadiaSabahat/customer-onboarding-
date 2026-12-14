const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function trimRequired(value) {
  const trimmed = String(value ?? '').trim()
  return trimmed.length > 0 ? trimmed : null
}

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(String(email).trim())
}

export function isValidOptionalUrl(url) {
  const trimmed = String(url ?? '').trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export const PASSWORD_REQUIREMENTS = [
  { id: 'length', label: 'Minimum 12 characters', test: (p) => p.length >= 12 },
  { id: 'upper', label: 'At least one uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', label: 'At least one lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'digit', label: 'At least one number', test: (p) => /\d/.test(p) },
  {
    id: 'special',
    label: 'At least one special character',
    test: (p) => /[^A-Za-z0-9]/.test(p),
  },
]

export function getPasswordRequirementStatus(password) {
  return PASSWORD_REQUIREMENTS.map((rule) => ({
    ...rule,
    met: rule.test(password),
  }))
}

export function isPasswordValid(password) {
  return getPasswordRequirementStatus(password).every((r) => r.met)
}