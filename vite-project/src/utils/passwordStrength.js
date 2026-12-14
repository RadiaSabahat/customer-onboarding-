import { getPasswordRequirementStatus } from './validation.js'

export function getPasswordStrength(password) {
  if (!password) {
    return { label: '', score: 0 }
  }

  const metCount = getPasswordRequirementStatus(password).filter((r) => r.met).length
  const total = getPasswordRequirementStatus(password).length

  if (metCount < 3) {
    return { label: 'Weak', score: 1 }
  }
  if (metCount < total) {
    return { label: 'Medium', score: 2 }
  }
  if (password.length >= 16) {
    return { label: 'Strong', score: 3 }
  }
  return { label: 'Medium', score: 2 }
}