import { Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'
import CustomerAppLayout from './components/layout/CustomerAppLayout.jsx'
import LandingPage from './pages/LandingPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import AdminOverviewPage from './pages/admin/AdminOverviewPage.jsx'
import AdminPermissionsPage from './pages/admin/AdminPermissionsPage.jsx'
import WelcomePage from './pages/app/WelcomePage.jsx'
import SetupWizardPage from './pages/app/SetupWizardPage.jsx'
import DashboardPage from './pages/app/DashboardPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="permissions" element={<AdminPermissionsPage />} />
      </Route>
      <Route path="/app" element={<CustomerAppLayout />}>
        <Route path="welcome" element={<WelcomePage />} />
        <Route path="setup" element={<SetupWizardPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  )
}