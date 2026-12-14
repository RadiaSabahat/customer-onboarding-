import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ROLES } from '../config/mockAuth.js'
import TextField from '../components/ui/TextField.jsx'
import PasswordField from '../components/ui/PasswordField.jsx'
import { signIn } from '../services/auth/mockAuthService.js'

export default function SignInPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState(ROLES.CUSTOMER_ADMIN)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await signIn({ role, email, password })
    setLoading(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    navigate(result.redirectTo, { replace: true })
  }

  return (
    <main id="main-content" className="public-page-main sign-in-main">
      <div className="sign-in-card">
        <h1>Sign in</h1>
        <p className="text-muted">Choose your role and enter your credentials.</p>

        <form className="sign-in-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="role-fieldset">
            <legend>Role</legend>
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value={ROLES.IOT_ADMIN}
                checked={role === ROLES.IOT_ADMIN}
                onChange={() => setRole(ROLES.IOT_ADMIN)}
              />
              IoT Admin
            </label>
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value={ROLES.CUSTOMER_ADMIN}
                checked={role === ROLES.CUSTOMER_ADMIN}
                onChange={() => setRole(ROLES.CUSTOMER_ADMIN)}
              />
              Customer Admin
            </label>
          </fieldset>

          <TextField
            id="sign-in-email"
            label="Email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordField
            id="sign-in-password"
            label="Password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="btn btn-primary sign-in-submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="sign-in-footer-link">
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  )
}