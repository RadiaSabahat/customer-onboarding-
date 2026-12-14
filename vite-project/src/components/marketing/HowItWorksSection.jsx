import { Link } from 'react-router-dom'
import { JOURNEY_STEPS } from '../../data/marketingContent.js'

export default function HowItWorksSection() {
  return (
    <section
      className="marketing-section marketing-section-alt"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="marketing-container">
        <div className="marketing-section-head">
          <h2 id="how-title">How it works</h2>
          <p className="text-muted">
            Your path from boxed hardware to live services — onboarding today covers registration;
            device setup continues in your tenant.
          </p>
        </div>
        <ol className="journey-timeline">
          {JOURNEY_STEPS.map((item) => (
            <li key={item.step} className="journey-step">
              <span className="journey-step-num">{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p className="text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="journey-cta-line">
          Ready to begin?{' '}
          <Link className="btn btn-primary" to="/register">
            Get started
          </Link>
        </p>
      </div>
    </section>
  )
}