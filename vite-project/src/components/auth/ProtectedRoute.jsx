import { Navigate, useLocation } from 'react-router-dom'
import { getSession } from '../../services/auth/session.js'

export default function ProtectedRoute({ allowedRole, children }) {
  const session = getSession()
  const location = useLocation()

  if (!session) {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />
  }

  if (allowedRole && session.role !== allowedRole) {
    return <Navigate to="/sign-in" replace />
  }

  return children
}