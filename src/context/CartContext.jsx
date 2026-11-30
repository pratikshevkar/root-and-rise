
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'root-rise-cart'

function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)

    if (!savedCart) return []

    const parsedCart = JSON.parse(savedCart)

    if (!Array.isArray(parsedCart)) return []

    return parsedCart.filter(item =>
      item &&
      item.id !== undefined &&
      Number.isFinite(Number(item.price)) &&
      Number(item.price) >= 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)

  // Save cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      )
    } catch (error) {
      console.error('Unable to save cart:', error)
    }
  }, [cart])

  // Add product or increase its quantity
  const addToCart = (product) => {
    if (
      !product ||
      product.id === undefined ||
      !Number.isFinite(Number(product.price)) ||
      Number(product.price) < 0
    ) {
      console.error('Invalid product:', product)
      return
    }

    setCart(currentCart => {
      const existing = currentCart.find(
        item => item.id === product.id
      )

      if (existing) {
        return currentCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...currentCart,
        {
          ...product,
          price: Number(product.price),
          quantity: 1
        }
      ]
    })
  }

  // Remove product completely
  const removeFromCart = (id) => {
    setCart(currentCart =>
      currentCart.filter(item => item.id !== id)
    )
  }

  // Update product quantity
  const updateQuantity = (id, quantity) => {
    const newQuantity = Number(quantity)

    if (
      !Number.isInteger(newQuantity) ||
      newQuantity < 1
    ) {
      return
    }

    setCart(currentCart =>
      currentCart.map(item =>
        item.id === id
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  // Empty entire cart
  const clearCart = () => {
    setCart([])
  }

  // Calculate cart information
  const cartCount = useMemo(
    () => cart.reduce(
      (total, item) => total + item.quantity,
      0
    ),
    [cart]
  )

  const cartTotal = useMemo(
    () => cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ),
    [cart]
  )

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error(
      'useCart must be used inside CartProvider'
    )
  }

  return context
}
