const useMock = import.meta.env.VITE_USE_MOCK_API !== 'false'

export function isMockApiEnabled() {
  return useMock
}

export function getApiBaseUrl() {
  const base = import.meta.env.VITE_API_BASE_URL ?? ''
  return base.replace(/\/$/, '')
}

export async function apiFetch(path, options = {}) {
  const base = getApiBaseUrl()
  const url = base ? `${base}${path}` : path
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
  return response
}