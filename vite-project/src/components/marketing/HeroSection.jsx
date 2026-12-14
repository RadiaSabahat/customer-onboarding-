import { Link } from 'react-router-dom'
import { sectionLink } from '../../utils/marketingLinks.js'

export default function HeroSection() {
  return (
    <section className="marketing-hero" id="top" aria-labelledby="hero-title">
      <div className="marketing-container marketing-hero-grid">
        <div className="marketing-hero-copy">
          <p className="marketing-eyebrow">IoT for operations teams</p>
          <h1 id="hero-title">Connect facilities, assets, and people with IoTDots</h1>
          <p className="marketing-hero-lead">
            Buy proven hardware, activate in minutes, and run your services on a dedicated tenant.
            From gateway to cloud — one journey, built for scale.
          </p>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary btn-lg" to="/register">
              Get started
            </Link>
            <Link className="btn btn-outline btn-lg" to={sectionLink('products')}>
              Explore products
            </Link>
          </div>
        </div>
        <div className="marketing-hero-visual" aria-hidden="true">
          <div className="hero-device-card">
            <span className="hero-device-label">Gateway Pro</span>
            <div className="hero-device-pulse" />
            <ul className="hero-device-stats">
              <li>12 beacons online</li>
              <li>99.9% uptime</li>
              <li>Cloud sync active</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}