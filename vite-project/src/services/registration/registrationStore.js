const REQUESTS_KEY = 'iotdots.registration.requests.v1'

function readAll() {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeAll(requests) {
  localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests))
}

export function getRegistrationRequests() {
  return readAll().filter((r) => r.status !== 'deleted')
}

export function getPendingRequests() {
  return getRegistrationRequests().filter((r) => r.status === 'pending')
}

export function getActiveRequestByEmail(email) {
  const normalized = String(email).trim().toLowerCase()
  return getRegistrationRequests().find(
    (r) =>
      r.status === 'active' &&
      r.administrator?.email?.trim().toLowerCase() === normalized,
  )
}

export function isEmailRegistered(email) {
  const normalized = String(email).trim().toLowerCase()
  return getRegistrationRequests().some(
    (r) =>
      r.status !== 'deleted' &&
      r.administrator?.email?.trim().toLowerCase() === normalized,
  )
}

export function getRequestById(id) {
  return getRegistrationRequests().find((r) => r.id === id) ?? null
}

export function savePendingRegistration({ organization, administrator, activation, credentials }) {
  const record = {
    id: `req_${crypto.randomUUID()}`,
    status: 'pending',
    role: 'customer_admin',
    submittedAt: new Date().toISOString(),
    organization,
    administrator: {
      fullName: administrator.fullName,
      email: administrator.email.trim().toLowerCase(),
      phone: administrator.phone,
    },
    activation,
    credentials: { password: credentials.password },
  }
  const next = [...readAll(), record]
  writeAll(next)
  return record
}

export function activateRequest(id) {
  const all = readAll()
  const index = all.findIndex((r) => r.id === id)
  if (index === -1) return null
  all[index] = {
    ...all[index],
    status: 'active',
    activatedAt: new Date().toISOString(),
  }
  writeAll(all)
  return all[index]
}

export function deleteRequest(id) {
  const all = readAll().filter((r) => r.id !== id)
  writeAll(all)
}

export function updateActiveOrganization(requestId, organizationPatch, administratorPatch) {
  const all = readAll()
  const index = all.findIndex((r) => r.id === requestId && r.status === 'active')
  if (index === -1) return null
  all[index] = {
    ...all[index],
    organization: { ...all[index].organization, ...organizationPatch },
    administrator: { ...all[index].administrator, ...administratorPatch },
  }
  writeAll(all)
  return all[index]
}