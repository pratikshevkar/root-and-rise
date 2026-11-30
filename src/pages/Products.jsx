
import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Products() {
  return (
    <main className="section">
      <div className="section-heading">
        <span className="eyebrow">ROOT & RISE COLLECTION</span>
        <h2>Find your perfect gardening kit.</h2>
        <p>Thoughtfully curated essentials for your green space.</p>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}

export default Products
