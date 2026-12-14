const STEPS = [
  { id: 'organization', label: 'Organization' },
  { id: 'administrator', label: 'Administrator' },
  { id: 'activation', label: 'Product activation' },
]

export default function FormProgress({ activeSection }) {
  const activeIndex = STEPS.findIndex((s) => s.id === activeSection)

  return (
    <nav className="form-progress" aria-label="Registration sections">
      <ol>
        {STEPS.map((step, index) => {
          const state =
            index < activeIndex ? 'complete' : index === activeIndex ? 'current' : 'upcoming'
          return (
            <li key={step.id} className={`form-progress-step ${state}`}>
              <span className="form-progress-index">{index + 1}</span>
              <span className="form-progress-label">{step.label}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}