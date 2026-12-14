import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ROLES } from '../../config/mockAuth.js'
import ProtectedRoute from '../auth/ProtectedRoute.jsx'
import { clearSession, getSession } from '../../services/auth/session.js'

export default function CustomerAppLayout() {
  return (
    <ProtectedRoute allowedRole={ROLES.CUSTOMER_ADMIN}>
      <CustomerShell />
    </ProtectedRoute>
  )
}

function CustomerShell() {
  const navigate = useNavigate()
  const session = getSession()

  function handleSignOut() {
    clearSession()
    navigate('/sign-in', { replace: true })
  }

  return (
    <div className="portal-layout customer-layout">
      <header className="portal-header">
        <Link className="marketing-brand" to="/app/welcome">
          {session?.organizationName || 'IoTDots'}
        </Link>
        <nav className="portal-tabs" aria-label="Customer portal">
          <NavLink
            to="/app/welcome"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Welcome
          </NavLink>
          <NavLink to="/app/setup" className={({ isActive }) => (isActive ? 'active' : '')}>
            Setup
          </NavLink>
          <NavLink
            to="/app/dashboard"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Dashboard
          </NavLink>
        </nav>
        <div className="portal-header-actions">
          <span className="text-muted portal-user">{session?.displayName}</span>
          <button type="button" className="btn btn-ghost" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>
      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  )
}