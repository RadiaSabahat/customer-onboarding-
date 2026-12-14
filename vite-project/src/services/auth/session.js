import { ROLES } from '../../config/mockAuth.js'

const SESSION_KEY = 'iotdots.session'

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setSession(session) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY)
}

export function isIotAdminSession() {
  return getSession()?.role === ROLES.IOT_ADMIN
}

export function isCustomerAdminSession() {
  return getSession()?.role === ROLES.CUSTOMER_ADMIN
}