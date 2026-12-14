import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS } from '../../data/marketingContent.js'
import { sectionLink } from '../../utils/marketingLinks.js'

export default function MarketingFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="marketing-footer">
      <div className="marketing-container marketing-footer-grid">
        <div className="marketing-footer-brand">
          <Link className="marketing-brand" to="/">
            IoTDots
          </Link>
          <p className="text-muted">
            Hardware, connectivity, and cloud services for organizations that run on real-world
            data.
          </p>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title} className="marketing-footer-col">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.hash ? (
                    <Link to={sectionLink(link.hash)}>{link.label}</Link>
                  ) : (
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="marketing-container marketing-footer-bottom">
        <p className="text-muted">© {year} IoTDots. All rights reserved.</p>
      </div>
    </footer>
  )
}