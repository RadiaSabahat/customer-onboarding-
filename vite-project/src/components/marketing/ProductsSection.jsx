import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/marketingContent.js'

export default function ProductsSection() {
  return (
    <section className="marketing-section" id="products" aria-labelledby="products-title">
      <div className="marketing-container">
        <div className="marketing-section-head">
          <h2 id="products-title">Products</h2>
          <p className="text-muted">
            Hardware bundles ship with activation codes. Expand with sensors and tags as you grow.
          </p>
        </div>
        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <article key={product.id} className="product-card">
              <p className="product-sku">{product.sku}</p>
              <h3>{product.name}</h3>
              <p className="text-muted">{product.tagline}</p>
              <ul className="product-highlights">
                {product.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="product-cta" to="/register">
                Purchase &amp; activate
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}