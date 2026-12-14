import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TextField from '../../components/ui/TextField.jsx'
import SearchableSelect from '../../components/ui/SearchableSelect.jsx'
import { getSession } from '../../services/auth/session.js'
import {
  getRequestById,
  updateActiveOrganization,
} from '../../services/registration/registrationStore.js'
import { INDUSTRIES } from '../../data/formOptions.js'
import { getCountryOptions } from '../../data/countries.js'
import {
  ONBOARDING_STEP_DEFS,
  STEP_STATUS,
} from '../../features/customer-onboarding/onboardingModel.js'
import {
  loadOnboardingProgress,
  saveOnboardingProgress,
  setStepStatus,
} from '../../features/customer-onboarding/onboardingStore.js'
import {
  buildInventoryFromPurchase,
  checkGatewayConnection,
  simulateBeaconDetection,
} from '../../features/customer-onboarding/onboardingApi.js'
const countryOptions = getCountryOptions()

export default function SetupWizardPage() {
  const session = getSession()
  const requestId = session?.requestId
  const [request, setRequest] = useState(() => getRequestById(requestId))
  const [stepIndex, setStepIndex] = useState(0)
  const [progress, setProgress] = useState(() => loadOnboardingProgress(requestId))
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  const inventory = useMemo(
    () => buildInventoryFromPurchase(request?.activation?.hardware),
    [request],
  )
  const gateways = inventory.filter((d) => d.type === 'gateway')
  const beacons = inventory.filter((d) => d.type === 'beacon')

  const [orgForm, setOrgForm] = useState({
    name: request?.organization?.name ?? '',
    industry: request?.organization?.industry ?? '',
    country: request?.organization?.country ?? '',
    city: request?.organization?.city ?? '',
    website: request?.organization?.website ?? '',
    adminName: request?.administrator?.fullName ?? '',
    email: request?.administrator?.email ?? '',
    phone: request?.administrator?.phone ?? '',
  })
  const [editingOrg, setEditingOrg] = useState(false)

  useEffect(() => {
    saveOnboardingProgress(requestId, progress)
  }, [progress, requestId])

  useEffect(() => {
    if (progress.currentStepIndex != null) {
      setStepIndex(progress.currentStepIndex)
    }
  }, [])

  function persistStepIndex(next) {
    setStepIndex(next)
    setProgress((p) => ({ ...p, currentStepIndex: next }))
  }

  function completeStep(stepId) {
    setProgress((p) => setStepStatus(p, stepId, STEP_STATUS.COMPLETED))
  }

  function saveOrgAndContinue() {
    const updated = updateActiveOrganization(
      requestId,
      {
        name: orgForm.name,
        industry: orgForm.industry,
        country: orgForm.country,
        city: orgForm.city,
        website: orgForm.website,
      },
      { fullName: orgForm.adminName, phone: orgForm.phone },
    )
    if (updated) setRequest(updated)
    completeStep('confirmOrg')
    setEditingOrg(false)
    persistStepIndex(1)
  }

  async function handleCheckGateway() {
    setBusy(true)
    setNotice('')
    const result = await checkGatewayConnection(progress)
    setProgress((p) => ({
      ...p,
      gateway: {
        connectionStatus: result.connectionStatus,
        lastSeen: result.lastSeen,
        _checkCount: result._checkCount,
      },
    }))
    setNotice(result.message)
    setBusy(false)
    if (result.connectionStatus === 'online') {
      completeStep('connectGateway')
    } else {
      setProgress((p) => setStepStatus(p, 'connectGateway', STEP_STATUS.IN_PROGRESS))
    }
  }

  async function handleDetectBeacons() {
    setBusy(true)
    const detected = await simulateBeaconDetection(beacons)
    setProgress((p) => ({
      ...p,
      beacons: detected.map((b) => ({
        ...b,
        registrationStatus: 'registered',
      })),
    }))
    setBusy(false)
    completeStep('registerBeacons')
    setNotice('Beacon registration updated (mock). Detection requires live telemetry API.')
  }

  function finishOnboarding() {
    const gatewayOk = progress.gateway?.connectionStatus === 'online'
    const beaconsOk = progress.steps.registerBeacons?.status === STEP_STATUS.COMPLETED
    if (!gatewayOk || !beaconsOk) {
      setNotice('Complete gateway connection and beacon registration before activating.')
      setProgress((p) =>
        setStepStatus(p, 'verifyActivate', STEP_STATUS.ACTION_REQUIRED),
      )
      return
    }
    setProgress((p) => {
      const next = setStepStatus(p, 'verifyActivate', STEP_STATUS.COMPLETED)
      return { ...next, completedAt: new Date().toISOString() }
    })
    navigate('/app/dashboard')
  }

  const step = ONBOARDING_STEP_DEFS[stepIndex]

  return (
    <div className="portal-panel setup-wizard">
      <h1>Guided setup</h1>
      <ol className="setup-stepper">
        {ONBOARDING_STEP_DEFS.map((s, i) => (
          <li key={s.id} className={i === stepIndex ? 'current' : i < stepIndex ? 'done' : ''}>
            {i + 1}. {s.title}
          </li>
        ))}
      </ol>

      {notice ? <p className="field-hint">{notice}</p> : null}

      {step.id === 'confirmOrg' ? (
        <section>
          <h2>Confirm organization details</h2>
          {!editingOrg ? (
            <>
              <dl className="detail-list">
                <div>
                  <dt>Organization</dt>
                  <dd>{orgForm.name}</dd>
                </div>
                <div>
                  <dt>Administrator</dt>
                  <dd>
                    {orgForm.adminName} ({orgForm.email})
                  </dd>
                </div>
              </dl>
              <button type="button" className="btn btn-ghost" onClick={() => setEditingOrg(true)}>
                Edit
              </button>
              <button type="button" className="btn btn-primary" onClick={saveOrgAndContinue}>
                Confirm and continue
              </button>
            </>
          ) : (
            <>
              <TextField
                label="Organization name"
                value={orgForm.name}
                onChange={(e) => setOrgForm((f) => ({ ...f, name: e.target.value }))}
              />
              <SearchableSelect
                label="Industry"
                options={INDUSTRIES}
                value={orgForm.industry}
                onChange={(v) => setOrgForm((f) => ({ ...f, industry: v }))}
              />
              <div className="form-row">
                <TextField
                  label="City"
                  value={orgForm.city}
                  onChange={(e) => setOrgForm((f) => ({ ...f, city: e.target.value }))}
                />
                <SearchableSelect
                  label="Country"
                  options={countryOptions}
                  value={orgForm.country}
                  onChange={(v) => setOrgForm((f) => ({ ...f, country: v }))}
                />
              </div>
              <TextField
                label="Website"
                value={orgForm.website}
                onChange={(e) => setOrgForm((f) => ({ ...f, website: e.target.value }))}
              />
              <button type="button" className="btn btn-primary" onClick={saveOrgAndContinue}>
                Save changes
              </button>
            </>
          )}
        </section>
      ) : null}

      {step.id === 'reviewHardware' ? (
        <section>
          <h2>Review purchased hardware</h2>
          <div className="inventory-grid">
            {inventory.map((item) => (
              <article key={item.id} className="inventory-card">
                <h3>{item.name}</h3>
                <p className="text-muted">{item.type}</p>
                <dl className="detail-list compact">
                  <div>
                    <dt>Serial</dt>
                    <dd>{item.serialNumber}</dd>
                  </div>
                  <div>
                    <dt>Model</dt>
                    <dd>{item.model}</dd>
                  </div>
                  <div>
                    <dt>Activation</dt>
                    <dd>{item.activationStatus}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              completeStep('reviewHardware')
              persistStepIndex(2)
            }}
          >
            Confirm hardware
          </button>
        </section>
      ) : null}

      {step.id === 'connectGateway' ? (
        <section>
          <h2>Connect gateway</h2>
          <ol className="instruction-list text-muted">
            <li>Power on the gateway.</li>
            <li>Connect using Ethernet or the provisioning flow for your model.</li>
            <li>Wait for the device to reach the IoTDots platform.</li>
          </ol>
          {gateways[0] ? (
            <div className="gateway-card">
              <h3>{gateways[0].name}</h3>
              <p>
                Status:{' '}
                <strong>{progress.gateway?.connectionStatus?.replace(/_/g, ' ') ?? 'not connected'}</strong>
              </p>
              {progress.gateway?.lastSeen ? (
                <p className="text-muted">Last seen: {new Date(progress.gateway.lastSeen).toLocaleString()}</p>
              ) : null}
            </div>
          ) : null}
          <p className="mock-banner">Gateway provisioning API integration point — mock connection only.</p>
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy}
            onClick={handleCheckGateway}
          >
            {busy ? 'Checking…' : 'Check connection'}
          </button>
        </section>
      ) : null}

      {step.id === 'registerBeacons' ? (
        <section>
          <h2>Register and associate beacons</h2>
          <ul className="beacon-list">
            {beacons.map((b) => {
              const saved = progress.beacons?.find((x) => x.id === b.id)
              return (
                <li key={b.id}>
                  <strong>{b.name}</strong> — {b.serialNumber}
                  <span className="beacon-status text-muted">
                    {saved?.registrationStatus ?? 'pending_registration'} /{' '}
                    {saved?.detectionStatus ?? 'not_detected'}
                  </span>
                </li>
              )
            })}
          </ul>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={handleDetectBeacons}>
            {busy ? 'Scanning…' : 'Run detection scan (mock)'}
          </button>
        </section>
      ) : null}

      {step.id === 'verifyActivate' ? (
        <section>
          <h2>Verify and activate</h2>
          <ul className="checklist">
            <li>Organization confirmed — {progress.steps.confirmOrg?.status}</li>
            <li>Hardware confirmed — {progress.steps.reviewHardware?.status}</li>
            <li>Gateway — {progress.gateway?.connectionStatus}</li>
            <li>Beacons — {progress.steps.registerBeacons?.status}</li>
          </ul>
          <button type="button" className="btn btn-primary" onClick={finishOnboarding}>
            Activate services
          </button>
        </section>
      ) : null}

      <div className="wizard-nav">
        {stepIndex > 0 ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => persistStepIndex(stepIndex - 1)}
          >
            Back
          </button>
        ) : (
          <span />
        )}
        <Link className="btn btn-ghost" to="/app/welcome">
          Exit setup
        </Link>
        {stepIndex < ONBOARDING_STEP_DEFS.length - 1 &&
        progress.steps[step.id]?.status === STEP_STATUS.COMPLETED ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => persistStepIndex(stepIndex + 1)}
          >
            Next
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}