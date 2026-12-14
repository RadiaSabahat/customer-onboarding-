import { createDefaultProgress, ONBOARDING_STEP_DEFS, STEP_STATUS } from './onboardingModel.js'

function storageKey(requestId) {
  return `iotdots.onboarding.progress.${requestId}`
}

export function loadOnboardingProgress(requestId) {
  if (!requestId) return createDefaultProgress()
  try {
    const raw = localStorage.getItem(storageKey(requestId))
    if (!raw) return createDefaultProgress()
    return { ...createDefaultProgress(), ...JSON.parse(raw) }
  } catch {
    return createDefaultProgress()
  }
}

export function saveOnboardingProgress(requestId, progress) {
  if (!requestId) return
  localStorage.setItem(storageKey(requestId), JSON.stringify(progress))
}

export function computeCompletionPercent(progress) {
  const completed = ONBOARDING_STEP_DEFS.filter(
    (s) => progress.steps[s.id]?.status === STEP_STATUS.COMPLETED,
  ).length
  return Math.round((completed / ONBOARDING_STEP_DEFS.length) * 100)
}

export function setStepStatus(progress, stepId, status) {
  return {
    ...progress,
    steps: {
      ...progress.steps,
      [stepId]: { status, updatedAt: new Date().toISOString() },
    },
  }
}