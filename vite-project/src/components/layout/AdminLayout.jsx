import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ROLES } from '../../config/mockAuth.js'
import ProtectedRoute from '../auth/ProtectedRoute.jsx'
import { clearSession, getSession } from '../../services/auth/session.js'

export default function AdminLayout() {
  return (
    <ProtectedRoute allowedRole={ROLES.IOT_ADMIN}>
      <AdminShell />
    </ProtectedRoute>
  )
}

function AdminShell() {
  const navigate = useNavigate()
  const session = getSession()

  function handleSignOut() {
    clearSession()
    navigate('/sign-in', { replace: true })
  }

  return (
    <div className="portal-layout admin-layout">
      <header className="portal-header">
        <Link className="marketing-brand" to="/admin">
          IoTDots Admin
        </Link>
        <nav className="portal-tabs" aria-label="Admin sections">
          <NavLink to="/admin" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Overview
          </NavLink>
          <NavLink to="/admin/permissions" className={({ isActive }) => (isActive ? 'active' : '')}>
            Permissions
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