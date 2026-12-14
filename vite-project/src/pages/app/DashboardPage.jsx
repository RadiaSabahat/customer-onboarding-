import { Link } from 'react-router-dom'
import { getSession } from '../../services/auth/session.js'
import {
  computeCompletionPercent,
  loadOnboardingProgress,
} from '../../features/customer-onboarding/onboardingStore.js'
import { summarizeHardware } from '../../features/customer-onboarding/hardwareInventory.js'
import { getRequestById } from '../../services/registration/registrationStore.js'

export default function DashboardPage() {
  const session = getSession()
  const request = getRequestById(session?.requestId)
  const progress = loadOnboardingProgress(session?.requestId)
  const percent = computeCompletionPercent(progress)
  const summary = summarizeHardware(request?.activation?.hardware)

  if (percent < 100 && !progress.completedAt) {
    return (
      <div className="portal-panel">
        <h1>Dashboard</h1>
        <p className="text-muted">Complete onboarding to unlock the operational dashboard.</p>
        <Link className="btn btn-primary" to="/app/setup">
          Continue setup
        </Link>
      </div>
    )
  }

  return (
    <div className="portal-panel">
      <h1>Operations dashboard</h1>
      <p className="mock-banner">Demo KPIs — connect telemetry and device APIs for live data.</p>
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Total devices</span>
          <strong>{summary.gateways + summary.beacons + summary.other}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Online gateways</span>
          <strong>{progress.gateway?.connectionStatus === 'online' ? summary.gateways : 0}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Active beacons</span>
          <strong>{progress.beacons?.filter((b) => b.detectionStatus === 'detected').length ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Recent alarms</span>
          <strong>0</strong>
        </div>
      </div>
      <p className="text-muted">
        Live telemetry, battery health, and events will appear here when backend services are
        connected.
      </p>
    </div>
  )
}