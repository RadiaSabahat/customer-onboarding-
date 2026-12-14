import { EXAMPLE_CUSTOMERS } from '../../data/marketingContent.js'

export default function ExampleCustomersSection() {
  return (
    <section className="marketing-section" id="customers" aria-labelledby="customers-title">
      <div className="marketing-container">
        <div className="marketing-section-head">
          <h2 id="customers-title">Organizations on IoTDots</h2>
          <p className="text-muted">
            See what happens after registration — each customer receives a dedicated tenant and
            continues with hardware setup in their workspace.
          </p>
          <p className="example-disclaimer" role="note">
            Example organizations shown for demonstration. These are not live customer records.
          </p>
        </div>
        <div className="customer-grid">
          {EXAMPLE_CUSTOMERS.map((org) => (
            <article key={org.id} className="customer-card">
              <div className="customer-card-head">
                <h3>{org.name}</h3>
                <span className="customer-badge">{org.status}</span>
              </div>
              <dl className="customer-meta">
                <div>
                  <dt>Industry</dt>
                  <dd>{org.industry}</dd>
                </div>
                <div>
                  <dt>Tenant</dt>
                  <dd>
                    <code>{org.tenant}</code>
                  </dd>
                </div>
              </dl>
              <p className="customer-next text-muted">{org.nextStep}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}