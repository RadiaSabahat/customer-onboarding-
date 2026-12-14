import { Link } from 'react-router-dom'

export default function SignInPage() {
  return (
    <main id="main-content" className="public-page-main sign-in-main">
      <div className="sign-in-card">
        <h1>Sign in</h1>
        <p className="text-muted">
          Sign-in will be available when your tenant backend is connected.
        </p>
        <p>
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  )
}