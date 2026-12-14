import { Link } from 'react-router-dom'
import RegistrationForm from '../components/registration/RegistrationForm.jsx'

export default function RegisterPage() {
  return (
    <main id="main-content" className="public-page-main register-main">
      <div className="register-card">
        <div className="register-intro">
          <h1>Create your account</h1>
          <p className="text-muted">
            Register your organization and activate your IoTDots purchase. Hardware setup continues
            after you sign in.
          </p>
          <p className="register-sign-in-link">
            Already have an account? <Link to="/sign-in">Sign in</Link>
          </p>
        </div>
        <RegistrationForm />
      </div>
    </main>
  )
}