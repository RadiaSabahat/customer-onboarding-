import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import TextField from '../ui/TextField.jsx'
import SearchableSelect from '../ui/SearchableSelect.jsx'
import PasswordField from '../ui/PasswordField.jsx'
import PhoneField from '../ui/PhoneField.jsx'
import CheckboxField from '../ui/CheckboxField.jsx'
import FormProgress from './FormProgress.jsx'
import { INDUSTRIES, PURCHASE_SOURCES } from '../../data/formOptions.js'
import {
  getCountryOptions,
  getDialCodeForCountry,
  suggestUserCountryCode,
} from '../../data/countries.js'
import {
  checkEmailAvailability,
  createRegistration,
  verifyActivationCode,
} from '../../services/api/registrationApi.js'
import { clearFormDraft, loadFormDraft, saveFormDraft } from '../../utils/formDraftStorage.js'
import {
  getPasswordRequirementStatus,
  isPasswordValid,
  isValidEmail,
  isValidOptionalUrl,
  trimRequired,
} from '../../utils/validation.js'
import { getPasswordStrength } from '../../utils/passwordStrength.js'
import { formatToE164, isValidPhone } from '../../utils/phone.js'
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js'
import { isMockApiEnabled } from '../../services/api/client.js'

const countryOptions = getCountryOptions()

function defaultPhoneCountryKey(countryCode) {
  const dial = getDialCodeForCountry(countryCode)
  return `${countryCode}|${dial}`
}

function buildInitialState() {
  const suggested = suggestUserCountryCode()
  const draft = loadFormDraft()
  const base = {
    organization: {
      name: '',
      industry: '',
      industryOther: '',
      country: suggested,
      city: '',
      website: '',
    },
    administrator: {
      fullName: '',
      email: '',
      phoneNational: '',
      phoneCountryKey: defaultPhoneCountryKey(suggested),
      password: '',
      confirmPassword: '',
    },
    activation: {
      code: '',
      purchaseSource: '',
      purchaseSourceOther: '',
    },
    termsAccepted: false,
  }

  if (!draft) return base

  return {
    organization: { ...base.organization, ...draft.organization },
    administrator: {
      ...base.administrator,
      ...draft.administrator,
      password: '',
      confirmPassword: '',
    },
    activation: {
      ...base.activation,
      ...draft.activation,
    },
    termsAccepted: Boolean(draft.termsAccepted),
  }
}

function isValidOrgName(name) {
  const trimmed = trimRequired(name)
  if (!trimmed) return false
  return /^[a-zA-Z0-9\s&.'\-(),]+$/.test(trimmed)
}

function parsePhoneCountryKey(key) {
  if (!key) return { country: 'US', dial: '+1' }
  const [country, dial] = key.split('|')
  return { country, dial }
}

export default function RegistrationForm() {
  const [form, setForm] = useState(buildInitialState)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [activeSection, setActiveSection] = useState('organization')

  const [emailStatus, setEmailStatus] = useState('idle')
  const debouncedEmail = useDebouncedValue(form.administrator.email, 500)

  const [activationStatus, setActivationStatus] = useState('idle')
  const [activationResult, setActivationResult] = useState(null)

  const [submitStatus, setSubmitStatus] = useState('idle')
  const [submitResult, setSubmitResult] = useState(null)

  const orgRef = useRef(null)
  const adminRef = useRef(null)
  const activationRef = useRef(null)

  const patchOrganization = useCallback((patch) => {
    setForm((prev) => ({
      ...prev,
      organization: { ...prev.organization, ...patch },
    }))
  }, [])

  const patchAdministrator = useCallback((patch) => {
    setForm((prev) => ({
      ...prev,
      administrator: { ...prev.administrator, ...patch },
    }))
  }, [])

  const patchActivation = useCallback((patch) => {
    setForm((prev) => ({
      ...prev,
      activation: { ...prev.activation, ...patch },
    }))
  }, [])

  const prevOrgCountry = useRef(form.organization.country)
  useEffect(() => {
    if (prevOrgCountry.current === form.organization.country) return
    prevOrgCountry.current = form.organization.country
    if (form.organization.country) {
      patchAdministrator({
        phoneCountryKey: defaultPhoneCountryKey(form.organization.country),
      })
    }
  }, [form.organization.country, patchAdministrator])

  useEffect(() => {
    saveFormDraft({
      organization: form.organization,
      administrator: {
        fullName: form.administrator.fullName,
        email: form.administrator.email,
        phoneNational: form.administrator.phoneNational,
        phoneCountryKey: form.administrator.phoneCountryKey,
      },
      activation: form.activation,
      termsAccepted: form.termsAccepted,
    })
  }, [form])

  useEffect(() => {
    setActivationStatus('idle')
    setActivationResult(null)
  }, [form.activation.code])

  useEffect(() => {
    if (!isValidEmail(debouncedEmail)) {
      setEmailStatus(debouncedEmail.trim() ? 'invalid' : 'idle')
      return
    }

    let cancelled = false
    setEmailStatus('checking')

    checkEmailAvailability(debouncedEmail)
      .then((result) => {
        if (cancelled) return
        setEmailStatus(result.available ? 'available' : 'exists')
      })
      .catch(() => {
        if (!cancelled) setEmailStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [debouncedEmail])

  useEffect(() => {
    const sections = [
      { id: 'organization', el: orgRef.current },
      { id: 'administrator', el: adminRef.current },
      { id: 'activation', el: activationRef.current },
    ].filter((s) => s.el)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          const match = sections.find((s) => s.el === visible[0].target)
          if (match) setActiveSection(match.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((s) => observer.observe(s.el))
    return () => observer.disconnect()
  }, [])

  const passwordRequirements = useMemo(
    () => getPasswordRequirementStatus(form.administrator.password),
    [form.administrator.password],
  )
  const passwordStrength = useMemo(
    () => getPasswordStrength(form.administrator.password),
    [form.administrator.password],
  )

  const passwordsMatch =
    form.administrator.confirmPassword.length > 0 &&
    form.administrator.password === form.administrator.confirmPassword

  const emailError = useMemo(() => {
    if (fieldErrors.email) return fieldErrors.email
    if (emailStatus === 'invalid') return 'Enter a valid business email address.'
    if (emailStatus === 'exists') return null
    return null
  }, [fieldErrors.email, emailStatus])

  const validateAll = useCallback(() => {
    const errors = {}
    const org = form.organization
    const admin = form.administrator
    const act = form.activation
    const { country, dial } = parsePhoneCountryKey(admin.phoneCountryKey)

    if (!isValidOrgName(org.name)) {
      errors.organizationName = 'Enter your organization name.'
    }
    if (!org.industry) {
      errors.industry = 'Select an industry.'
    }
    if (org.industry === 'other' && !trimRequired(org.industryOther)) {
      errors.industryOther = 'Specify your industry.'
    }
    if (!org.country) {
      errors.country = 'Select a country.'
    }
    if (!trimRequired(org.city)) {
      errors.city = 'Enter your city.'
    }
    if (!isValidOptionalUrl(org.website)) {
      errors.website = 'Enter a valid URL starting with http:// or https://.'
    }

    if (!trimRequired(admin.fullName)) {
      errors.fullName = 'Enter your full name.'
    }
    if (!isValidEmail(admin.email)) {
      errors.email = 'Enter a valid business email address.'
    }
    if (emailStatus === 'checking') {
      errors.email = 'Wait until email verification finishes.'
    }
    if (emailStatus === 'exists') {
      errors.email = 'duplicate'
    }
    if (!isValidPhone(admin.phoneNational, country, dial)) {
      errors.phone = 'Enter a valid contact number for the selected country code.'
    }
    if (!isPasswordValid(admin.password)) {
      errors.password = 'Password does not meet all requirements.'
    }
    if (admin.password !== admin.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    if (!trimRequired(act.code)) {
      errors.activationCode = 'Enter your activation code.'
    }
    if (activationStatus !== 'verified') {
      errors.activationCode = errors.activationCode || 'Verify your activation code before continuing.'
    }
    if (!act.purchaseSource) {
      errors.purchaseSource = 'Select where you purchased the product.'
    }
    if (act.purchaseSource === 'other' && !trimRequired(act.purchaseSourceOther)) {
      errors.purchaseSourceOther = 'Specify your purchase source.'
    }
    if (!form.termsAccepted) {
      errors.terms = 'You must agree to the Terms of Service and Privacy Policy.'
    }

    return errors
  }, [form, emailStatus, activationStatus])

  const errors = useMemo(() => {
    if (!submitAttempted) {
      const partial = { ...fieldErrors }
      if (emailStatus === 'exists') partial.email = 'duplicate'
      return partial
    }
    return { ...validateAll(), ...fieldErrors }
  }, [submitAttempted, fieldErrors, validateAll, emailStatus])

  const canSubmit = useMemo(() => {
    const validationErrors = validateAll()
    return Object.keys(validationErrors).length === 0 && submitStatus !== 'loading'
  }, [validateAll, submitStatus])

  async function handleVerifyCode() {
    const code = trimRequired(form.activation.code)
    if (!code) {
      setFieldErrors((e) => ({ ...e, activationCode: 'Enter your activation code first.' }))
      return
    }

    setActivationStatus('loading')
    setFieldErrors((e) => {
      const next = { ...e }
      delete next.activationCode
      return next
    })

    const result = await verifyActivationCode(code)
    if (!result.ok) {
      setActivationStatus('error')
      setActivationResult(null)
      setFieldErrors((e) => ({
        ...e,
        activationCode: result.message || 'Unable to verify this code.',
      }))
      return
    }

    setActivationStatus('verified')
    setActivationResult(result)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitAttempted(true)
    const validationErrors = validateAll()
    setFieldErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return
    if (!canSubmit) return

    const { country, dial } = parsePhoneCountryKey(form.administrator.phoneCountryKey)
    const phoneE164 = formatToE164(form.administrator.phoneNational, country, dial)

    setSubmitStatus('loading')

    const payload = {
      organization: {
        name: trimRequired(form.organization.name),
        industry: form.organization.industry,
        industryOther:
          form.organization.industry === 'other'
            ? trimRequired(form.organization.industryOther)
            : undefined,
        country: form.organization.country,
        city: trimRequired(form.organization.city),
        website: trimRequired(form.organization.website) || undefined,
      },
      administrator: {
        fullName: trimRequired(form.administrator.fullName),
        email: form.administrator.email.trim().toLowerCase(),
        phone: phoneE164,
        password: form.administrator.password,
      },
      activation: {
        code: form.activation.code.trim().toUpperCase(),
        purchaseSource: form.activation.purchaseSource,
        purchaseSourceOther:
          form.activation.purchaseSource === 'other'
            ? trimRequired(form.activation.purchaseSourceOther)
            : undefined,
      },
      termsAccepted: form.termsAccepted,
    }

    const result = await createRegistration(payload)

    if (!result.ok) {
      setSubmitStatus('error')
      if (result.error === 'email_exists') {
        setEmailStatus('exists')
        setFieldErrors((prev) => ({ ...prev, email: 'duplicate' }))
      } else if (result.message) {
        setFieldErrors((prev) => ({ ...prev, form: result.message }))
      }
      return
    }

    setSubmitStatus('success')
    setSubmitResult(result)
    clearFormDraft()
  }

  function handleReset() {
    const fresh = buildInitialState()
    clearFormDraft()
    setForm({
      ...fresh,
      administrator: { ...fresh.administrator, password: '', confirmPassword: '' },
    })
    setFieldErrors({})
    setSubmitAttempted(false)
    setEmailStatus('idle')
    setActivationStatus('idle')
    setActivationResult(null)
    setSubmitStatus('idle')
    setSubmitResult(null)
  }

  if (submitStatus === 'success' && submitResult) {
    return (
      <div className="form-card registration-success">
        <h2>Account created</h2>
        {submitResult.mock && isMockApiEnabled() ? (
          <p className="mock-banner" role="status">
            Mock registration — no account was persisted. Connect a real API to enable production
            sign-up.
          </p>
        ) : null}
        <p>
          Your organization ID: <strong>{submitResult.organizationId}</strong>
        </p>
        <p>
          After email verification, you will sign in at:{' '}
          <strong>{submitResult.subdomain}</strong>
        </p>
        <p className="text-muted">{submitResult.message}</p>
        <Link className="btn btn-primary" to="/sign-in">
          Go to sign in
        </Link>
      </div>
    )
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit} noValidate>
      <FormProgress activeSection={activeSection} />

      {errors.form ? (
        <p className="form-level-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section ref={orgRef} className="form-section" aria-labelledby="section-org">
        <h2 id="section-org">Organization details</h2>
        <div className="form-row">
          <TextField
            id="org-name"
            label="Organization name"
            required
            placeholder="Enter your company/organization name"
            value={form.organization.name}
            onChange={(e) => patchOrganization({ name: e.target.value })}
            error={errors.organizationName}
          />
          <SearchableSelect
            id="industry"
            label="Industry"
            required
            options={INDUSTRIES}
            value={form.organization.industry}
            onChange={(v) => patchOrganization({ industry: v })}
            placeholder="Search industries…"
            error={errors.industry}
          />
        </div>
        {form.organization.industry === 'other' ? (
          <TextField
            id="industry-other"
            label="Specify industry"
            required
            value={form.organization.industryOther}
            onChange={(e) => patchOrganization({ industryOther: e.target.value })}
            error={errors.industryOther}
          />
        ) : null}
        <div className="form-row">
          <TextField
            id="city"
            label="City"
            required
            placeholder="Enter your city"
            value={form.organization.city}
            onChange={(e) => patchOrganization({ city: e.target.value })}
            error={errors.city}
          />
          <SearchableSelect
            id="country"
            label="Country"
            required
            options={countryOptions}
            value={form.organization.country}
            onChange={(v) => patchOrganization({ country: v })}
            placeholder="Search countries…"
            error={errors.country}
          />
        </div>
        <TextField
          id="website"
          label="Company website"
          type="url"
          placeholder="https://www.example.com"
          value={form.organization.website}
          onChange={(e) => patchOrganization({ website: e.target.value })}
          error={errors.website}
        />
      </section>

      <section ref={adminRef} className="form-section" aria-labelledby="section-admin">
        <h2 id="section-admin">Administrator account</h2>
        <TextField
          id="admin-name"
          label="Administrator full name"
          required
          placeholder="Enter your full name"
          value={form.administrator.fullName}
          onChange={(e) => patchAdministrator({ fullName: e.target.value })}
          error={errors.fullName}
        />
        <TextField
          id="admin-email"
          label="Business email address"
          type="email"
          required
          placeholder="name@company.com"
          autoComplete="email"
          value={form.administrator.email}
          onChange={(e) => patchAdministrator({ email: e.target.value })}
          error={emailError === 'duplicate' ? null : emailError}
          aria-invalid={Boolean(emailError)}
        />
        {emailStatus === 'checking' ? (
          <p className="field-hint">Checking email availability…</p>
        ) : null}
        {emailStatus === 'exists' || emailError === 'duplicate' ? (
          <p className="field-error" role="alert">
            An account with this email already exists. Please{' '}
            <Link to="/sign-in">sign in</Link> instead.
          </p>
        ) : null}
        {emailStatus === 'available' && isValidEmail(form.administrator.email) ? (
          <p className="field-success">This email is available.</p>
        ) : null}

        <PhoneField
          nationalValue={form.administrator.phoneNational}
          onNationalChange={(v) => patchAdministrator({ phoneNational: v })}
          phoneCountryKey={form.administrator.phoneCountryKey}
          onPhoneCountryKeyChange={(v) => patchAdministrator({ phoneCountryKey: v })}
          error={errors.phone}
        />

        <div className="form-row form-row--align-start">
          <PasswordField
            id="password"
            label="Password"
            required
            placeholder="Create a password"
            autoComplete="new-password"
            value={form.administrator.password}
            onChange={(e) => patchAdministrator({ password: e.target.value })}
            showStrength
            strengthLabel={passwordStrength.label}
            requirements={passwordRequirements}
            error={errors.password}
          />
          <PasswordField
            id="confirm-password"
            label="Confirm password"
            required
            placeholder="Confirm your password"
            autoComplete="new-password"
            value={form.administrator.confirmPassword}
            onChange={(e) => patchAdministrator({ confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            success={
              passwordsMatch && !errors.confirmPassword ? 'Passwords match.' : undefined
            }
          />
        </div>
      </section>

      <section ref={activationRef} className="form-section" aria-labelledby="section-activation">
        <h2 id="section-activation">Product activation</h2>
        <div className="activation-code-row">
          <TextField
            id="activation-code"
            label="Purchase / activation code"
            required
            placeholder="Enter your IoTDots activation code"
            value={form.activation.code}
            onChange={(e) => patchActivation({ code: e.target.value })}
            error={errors.activationCode}
            className="activation-code-input"
          />
          <button
            type="button"
            className="btn btn-secondary"
            disabled={activationStatus === 'loading'}
            onClick={handleVerifyCode}
          >
            {activationStatus === 'loading' ? 'Verifying…' : 'Verify code'}
          </button>
        </div>
        {activationStatus === 'verified' && activationResult ? (
          <div className="activation-summary" role="status">
            <p className="field-success">Activation code verified.</p>
            {activationResult.purchaseId ? (
              <p className="text-muted">Purchase reference: {activationResult.purchaseId}</p>
            ) : null}
            <ul className="hardware-list">
              {activationResult.hardware?.map((item) => (
                <li key={item.sku}>
                  {item.name} × {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <SearchableSelect
          id="purchase-source"
          label="Purchase source"
          required
          options={PURCHASE_SOURCES}
          value={form.activation.purchaseSource}
          onChange={(v) => patchActivation({ purchaseSource: v })}
          placeholder="Select purchase source"
          error={errors.purchaseSource}
        />
        {form.activation.purchaseSource === 'other' ? (
          <TextField
            id="purchase-source-other"
            label="Specify purchase source"
            required
            value={form.activation.purchaseSourceOther}
            onChange={(e) => patchActivation({ purchaseSourceOther: e.target.value })}
            error={errors.purchaseSourceOther}
          />
        ) : null}
      </section>

      <section className="form-section form-section-terms">
        <CheckboxField
          id="terms"
          required
          checked={form.termsAccepted}
          onChange={(v) => setForm((prev) => ({ ...prev, termsAccepted: v }))}
          error={errors.terms}
          label={
            <>
              I agree to the{' '}
              <a href="https://example.com/terms" target="_blank" rel="noreferrer">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="https://example.com/privacy" target="_blank" rel="noreferrer">
                Privacy Policy
              </a>
              .
            </>
          }
        />
      </section>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={handleReset}>
          Reset form
        </button>
        <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
          {submitStatus === 'loading' ? 'Creating account…' : 'Create account & activate product'}
        </button>
      </div>
      {!canSubmit && submitAttempted ? (
        <p className="field-hint form-submit-hint">
          Complete all required fields, verify your activation code, and accept the terms to
          continue.
        </p>
      ) : null}
    </form>
  )
}