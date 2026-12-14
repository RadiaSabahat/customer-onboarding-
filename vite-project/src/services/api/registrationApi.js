import { apiFetch, isMockApiEnabled } from './client.js'
import {
  mockCheckEmail,
  mockCreateRegistration,
  mockVerifyActivationCode,
} from '../mocks/mockRegistrationApi.js'

export async function checkEmailAvailability(email) {
  if (isMockApiEnabled()) {
    return mockCheckEmail(email)
  }
  const response = await apiFetch(
    `/api/v1/auth/check-email?email=${encodeURIComponent(email)}`,
  )
  if (!response.ok) {
    throw new Error('Unable to verify email availability.')
  }
  return response.json()
}

export async function verifyActivationCode(code) {
  if (isMockApiEnabled()) {
    return mockVerifyActivationCode(code)
  }
  const response = await apiFetch('/api/v1/activation/verify', {
    method: 'POST',
    body: JSON.stringify({ code }),
  })
  const data = await response.json()
  if (!response.ok) {
    return { ok: false, ...data }
  }
  return { ok: true, ...data }
}

export async function createRegistration(payload) {
  if (isMockApiEnabled()) {
    return mockCreateRegistration(payload)
  }
  const response = await apiFetch('/api/v1/registrations', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  const data = await response.json()
  if (!response.ok) {
    return { ok: false, ...data }
  }
  return { ok: true, ...data }
}