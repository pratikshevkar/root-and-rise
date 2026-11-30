
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import products from '../data/products'
import {
  ArrowLeft,
  Check,
  ShoppingBag
} from 'lucide-react'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart, cart } = useCart()
  const [added, setAdded] = useState(false)

  const product = products.find(
    item => item.id === Number(id)
  )

  if (!product) {
    return (
      <main className="section">
        <h2>Product not found</h2>
        <Link to="/products" className="text-link">
          <ArrowLeft size={17} />
          Back to products
        </Link>
      </main>
    )
  }

  const cartItem = cart.find(item => item.id === product.id)

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
  }

  return (
    <main className="product-details-page">
      <Link to="/products" className="text-link">
        <ArrowLeft size={17} />
        Back to products
      </Link>

      <div className="product-details-layout">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
          {product.tag && (
            <span className="product-tag">{product.tag}</span>
          )}
        </div>

        <div className="product-details-content">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.name}</h1>

          <h2 className="product-details-price">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </h2>

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="product-features">
            <h3>What's included</h3>

            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className={`add-cart-button details-add-button ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <Check size={18} />
                Added to cart
              </>
            ) : (
              <>
                <ShoppingBag size={18} />
                Add to cart
              </>
            )}
          </button>

          {added && (
            <div className="added-cart-message">
              <span>
                {product.name} is in your cart.
                {cartItem && ` Quantity: ${cartItem.quantity}`}
              </span>

              <Link to="/cart">
                View cart
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
