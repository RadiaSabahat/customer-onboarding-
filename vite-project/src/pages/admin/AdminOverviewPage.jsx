import { getPendingRequests, getRegistrationRequests } from '../../services/registration/registrationStore.js'
import { Link } from 'react-router-dom'

export default function AdminOverviewPage() {
  const pending = getPendingRequests().length
  const active = getRegistrationRequests().filter((r) => r.status === 'active').length

  return (
    <div className="portal-panel">
      <h1>IoT Admin overview</h1>
      <p className="text-muted">
        Review customer registration requests and approve organization administrators.
      </p>
      <dl className="admin-stats">
        <div>
          <dt>Pending requests</dt>
          <dd>{pending}</dd>
        </div>
        <div>
          <dt>Active organizations</dt>
          <dd>{active}</dd>
        </div>
      </dl>
      <Link className="btn btn-primary" to="/admin/permissions">
        Open permissions
      </Link>
    </div>
  )
}