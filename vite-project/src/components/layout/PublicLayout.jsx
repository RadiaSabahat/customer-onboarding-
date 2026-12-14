import { Outlet } from 'react-router-dom'
import MarketingNavbar from '../marketing/MarketingNavbar.jsx'
import MarketingFooter from '../marketing/MarketingFooter.jsx'
import HashScroll from '../marketing/HashScroll.jsx'

export default function PublicLayout() {
  return (
    <div className="public-site">
      <HashScroll />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <MarketingNavbar />
      <Outlet />
      <MarketingFooter />
    </div>
  )
}