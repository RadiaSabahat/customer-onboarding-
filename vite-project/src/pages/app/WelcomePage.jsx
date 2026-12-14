import { Link } from 'react-router-dom'
import { getSession } from '../../services/auth/session.js'
import { getRequestById } from '../../services/registration/registrationStore.js'
import { ONBOARDING_STEP_DEFS, STEP_STATUS } from '../../features/customer-onboarding/onboardingModel.js'
import {
  computeCompletionPercent,
  loadOnboardingProgress,
} from '../../features/customer-onboarding/onboardingStore.js'
import { summarizeHardware } from '../../features/customer-onboarding/hardwareInventory.js'

const STATUS_LABEL = {
  [STEP_STATUS.NOT_STARTED]: 'Not Started',
  [STEP_STATUS.IN_PROGRESS]: 'In Progress',
  [STEP_STATUS.COMPLETED]: 'Completed',
  [STEP_STATUS.ACTION_REQUIRED]: 'Action Required',
}

export default function WelcomePage() {
  const session = getSession()
  const request = getRequestById(session?.requestId)
  const progress = loadOnboardingProgress(session?.requestId)
  const percent = computeCompletionPercent(progress)
  const summary = summarizeHardware(request?.activation?.hardware)
  const started = percent > 0 && percent < 100
  const complete = progress.completedAt || percent === 100

  const firstName = session?.displayName?.split(' ')[0] || 'there'

  return (
    <div className="portal-panel">
      <h1>Welcome to IoTDots, {firstName}!</h1>
      <p className="welcome-intro">
        Your organization <strong>{session?.organizationName}</strong> is ready. Let&apos;s connect
        your IoT hardware and get your environment running.
      </p>
      <dl className="welcome-meta">
        <div>
          <dt>Role</dt>
          <dd>Organization Administrator</dd>
        </div>
        <div>
          <dt>Tenant URL</dt>
          <dd>
            <code>{session?.subdomain}</code>
          </dd>
        </div>
      </dl>

      <section className="welcome-hardware">
        <h2>Purchased hardware</h2>
        <ul className="hardware-summary-list">
          <li>Gateways: {summary.gateways}</li>
          <li>BLE beacons: {summary.beacons}</li>
          {summary.other > 0 ? <li>Other devices: {summary.other}</li> : null}
        </ul>
      </section>

      <section className="welcome-progress">
        <div className="progress-header">
          <h2>Onboarding progress</h2>
          <span>{percent}% complete</span>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
        </div>
        <ul className="checklist">
          {ONBOARDING_STEP_DEFS.map((step) => (
            <li key={step.id}>
              <span>{step.title}</span>
              <span className="checklist-status">
                {STATUS_LABEL[progress.steps[step.id]?.status] ?? 'Not Started'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="welcome-actions">
        {complete ? (
          <Link className="btn btn-primary" to="/app/dashboard">
            Go to dashboard
          </Link>
        ) : (
          <Link className="btn btn-primary" to="/app/setup">
            {started ? 'Continue setup' : 'Start setup'}
          </Link>
        )}
      </div>
    </div>
  )
}