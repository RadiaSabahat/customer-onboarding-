import { ACTIVATION_CODE_FIXTURES } from './activationCodes.fixture.js'

const EXISTING_EMAIL = 'existing@company.com'

const redeemedInSession = new Set()

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function mockCheckEmail(email) {
  await delay(300)
  const normalized = String(email).trim().toLowerCase()
  return {
    available: normalized !== EXISTING_EMAIL,
    email: normalized,
  }
}

export async function mockVerifyActivationCode(code) {
  await delay(500)
  const normalized = String(code).trim().toUpperCase()
  const fixture = ACTIVATION_CODE_FIXTURES[normalized]

  if (!fixture) {
    return { ok: false, error: 'invalid', message: 'This activation code is not recognized.' }
  }
  if (fixture.status === 'redeemed' || redeemedInSession.has(normalized)) {
    return {
      ok: false,
      error: 'redeemed',
      message: 'This activation code has already been redeemed.',
    }
  }
  if (fixture.status === 'expired') {
    return { ok: false, error: 'expired', message: 'This activation code has expired.' }
  }

  return {
    ok: true,
    code: normalized,
    purchaseId: fixture.purchaseId,
    hardware: fixture.hardware ?? [],
  }
}

function slugifyOrganizationName(name) {
  return String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32)
}

export async function mockCreateRegistration(payload) {
  await delay(800)

  const emailCheck = await mockCheckEmail(payload.administrator?.email)
  if (!emailCheck.available) {
    return {
      ok: false,
      error: 'email_exists',
      message: 'An account with this email already exists. Please sign in instead.',
    }
  }

  const code = String(payload.activation?.code ?? '')
    .trim()
    .toUpperCase()
  const verify = await mockVerifyActivationCode(code)
  if (!verify.ok) {
    return { ok: false, error: verify.error, message: verify.message }
  }

  redeemedInSession.add(code)

  const slug = slugifyOrganizationName(payload.organization?.name) || 'org'
  const organizationId = `org_${crypto.randomUUID().slice(0, 8)}`

  return {
    ok: true,
    organizationId,
    subdomain: `${slug}.iotdots.com`,
    message:
      'Registration received (mock). In production, we would email you a verification link before activating access.',
    mock: true,
  }
}