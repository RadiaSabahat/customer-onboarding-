import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../data/marketingContent.js'
import { sectionLink } from '../../utils/marketingLinks.js'

export default function MarketingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="marketing-nav">
      <div className="marketing-container marketing-nav-inner">
        <Link className="marketing-brand" to="/">
          IoTDots
        </Link>

        <button
          type="button"
          className="marketing-nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="marketing-nav-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="marketing-nav-menu"
          className={`marketing-nav-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.hash}
              className="marketing-nav-link"
              to={sectionLink(item.hash)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link className="marketing-nav-link" to="/sign-in" onClick={() => setMenuOpen(false)}>
            Sign in
          </Link>
          <Link
            className="btn btn-primary marketing-nav-cta"
            to="/register"
            onClick={() => setMenuOpen(false)}
          >
            Get started
          </Link>
        </nav>
      </div>
    </header>
  )
}