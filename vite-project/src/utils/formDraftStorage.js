const DRAFT_KEY = 'iotdots.register.draft'

const SENSITIVE_KEYS = new Set(['password', 'confirmPassword'])

export function loadFormDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    for (const key of SENSITIVE_KEYS) {
      if (key in parsed) delete parsed[key]
    }
    return parsed
  } catch {
    return null
  }
}

export function saveFormDraft(values) {
  const safe = { ...values }
  for (const key of SENSITIVE_KEYS) {
    delete safe[key]
  }
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(safe))
  } catch {
    // sessionStorage full or unavailable — ignore
  }
}

export function clearFormDraft() {
  sessionStorage.removeItem(DRAFT_KEY)
}