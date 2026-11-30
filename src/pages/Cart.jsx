
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal
  } = useCart()

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString('en-IN')}`

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <ShoppingBag size={34} />
          </div>

          <span className="eyebrow">YOUR CART</span>
          <h1>Your cart is empty</h1>
          <p>
            Your gardening journey starts with the right essentials.
            Explore our curated gardening kits.
          </p>

          <Link to="/products" className="primary-button">
            Explore products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="cart-header">
        <div>
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Shopping Cart</h1>
          <p>{cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart</p>
        </div>

        <button
          type="button"
          className="clear-cart-button"
          onClick={clearCart}
        >
          <Trash2 size={16} />
          Clear cart
        </button>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link
                to={`/products/${item.id}`}
                className="cart-item-image"
              >
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item-details">
                <span className="cart-item-category">
                  {item.category}
                </span>

                <h3>
                  <Link to={`/products/${item.id}`}>
                    {item.name}
                  </Link>
                </h3>

                <p className="cart-item-price">
                  {formatPrice(item.price)}
                </p>

                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-item-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>

              <strong className="cart-item-total">
                {formatPrice(item.price * item.quantity)}
              </strong>
            </article>
          ))}

          <Link to="/products" className="continue-shopping">
            <ArrowLeft size={16} />
            Continue shopping
          </Link>
        </section>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({cartCount} items)</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Estimated total</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>

          <p className="shipping-note">
            <Truck size={17} />
            Shipping charges will be confirmed at checkout.
          </p>

          <button
            type="button"
            className="checkout-button"
            disabled
          >
            Checkout coming soon
          </button>

          <p className="checkout-caption">
            Online ordering and payments are not available yet.
          </p>
        </aside>
      </div>
    </main>
  )
}

export default Cart
