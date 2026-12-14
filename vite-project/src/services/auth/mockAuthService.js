import { getMockIotAdminCredentials, ROLES } from '../../config/mockAuth.js'
import {
  getActiveRequestByEmail,
  getRegistrationRequests,
} from '../registration/registrationStore.js'
import { setSession } from './session.js'

export async function signIn({ role, email, password }) {
  await delay(350)

  if (role === ROLES.IOT_ADMIN) {
    return signInIotAdmin(email, password)
  }
  if (role === ROLES.CUSTOMER_ADMIN) {
    return signInCustomerAdmin(email, password)
  }
  return { ok: false, message: 'Select a sign-in role.' }
}

function signInIotAdmin(email, password) {
  const creds = getMockIotAdminCredentials()
  const normalized = String(email).trim().toLowerCase()

  if (normalized !== creds.email || password !== creds.password) {
    return { ok: false, message: 'Invalid email or password for IoT Admin.' }
  }

  setSession({
    role: ROLES.IOT_ADMIN,
    email: creds.email,
    displayName: 'IoT Administrator',
  })

  return { ok: true, role: ROLES.IOT_ADMIN, redirectTo: '/admin' }
}

function signInCustomerAdmin(email, password) {
  const normalized = String(email).trim().toLowerCase()
  const pending = getRegistrationRequests().find(
    (r) =>
      r.status === 'pending' && r.administrator?.email?.trim().toLowerCase() === normalized,
  )

  if (pending) {
    return {
      ok: false,
      message: 'Your registration is awaiting approval from an IoT administrator.',
    }
  }

  const active = getActiveRequestByEmail(normalized)
  if (!active || active.credentials?.password !== password) {
    return { ok: false, message: 'Invalid email or password for Customer Admin.' }
  }

  setSession({
    role: ROLES.CUSTOMER_ADMIN,
    email: normalized,
    displayName: active.administrator.fullName,
    requestId: active.id,
    organizationId: active.organization.organizationId,
    organizationName: active.organization.name,
    subdomain: active.organization.subdomain,
  })

  return { ok: true, role: ROLES.CUSTOMER_ADMIN, redirectTo: '/app/welcome' }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}