
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)

    setTimeout(() => {
      setAdded(false)
    }, 1500)
  }

  return (
    <article className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-image-link"
      >
        <div className="product-image">
          <img src={product.image} alt={product.name} />

          {product.tag && (
            <span className="product-tag">
              {product.tag}
            </span>
          )}
        </div>
      </Link>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>
          <Link to={`/products/${product.id}`}>
            {product.name}
          </Link>
        </h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>

          <button
            type="button"
            className={`add-cart-button ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <Check size={16} />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                Add to cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
