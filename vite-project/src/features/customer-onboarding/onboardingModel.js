export const ONBOARDING_STEP_DEFS = [
  { id: 'confirmOrg', title: 'Confirm Organization Details' },
  { id: 'reviewHardware', title: 'Review Purchased Hardware' },
  { id: 'connectGateway', title: 'Connect Gateway' },
  { id: 'registerBeacons', title: 'Register and Associate Beacons' },
  { id: 'verifyActivate', title: 'Verify Connectivity and Activate Services' },
]

export const STEP_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  ACTION_REQUIRED: 'action_required',
}

export function createDefaultProgress() {
  const steps = {}
  for (const def of ONBOARDING_STEP_DEFS) {
    steps[def.id] = {
      status: STEP_STATUS.NOT_STARTED,
      updatedAt: null,
    }
  }
  return {
    currentStepIndex: 0,
    steps,
    completedAt: null,
    gateway: {
      connectionStatus: 'not_connected',
      lastSeen: null,
    },
    beacons: [],
  }
}