import { Link } from 'react-router-dom'

export default function CtaSection() {
  return (
    <section className="marketing-cta-band" id="cta" aria-labelledby="cta-title">
      <div className="marketing-container marketing-cta-inner">
        <h2 id="cta-title">Ready to activate your hardware?</h2>
        <p className="text-muted">
          Create your organization, verify your purchase, and access your IoTDots tenant in one
          flow.
        </p>
        <Link className="btn btn-primary btn-lg" to="/register">
          Get started
        </Link>
      </div>
    </section>
  )
}