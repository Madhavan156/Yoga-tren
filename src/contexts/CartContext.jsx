import { createContext, useState, useContext, useEffect } from 'react'

// Create the cart context
const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load cart from localStorage
    const storedCart = localStorage.getItem('yoga_cart')
    if (storedCart) {
      setCart(JSON.parse(storedCart))
    }
    setLoading(false)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('yoga_cart', JSON.stringify(cart))
    }
  }, [cart, loading])

  // Add item to cart
  const addToCart = (course) => {
    // Check if course is already in cart
    if (cart.some(item => item.id === course.id)) {
      return false // Item already in cart
    }
    
    setCart([...cart, course])
    return true
  }

  // Remove item from cart
  const removeFromCart = (courseId) => {
    setCart(cart.filter(item => item.id !== courseId))
  }

  // Clear the entire cart
  const clearCart = () => {
    setCart([])
  }

  // Calculate cart total
  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price || 0), 0)
  }

  // Provide context value
  const value = {
    cart,
    loading,
    addToCart,
    removeFromCart,
    clearCart,
    getTotal,
    itemCount: cart.length
  }

  return (
    <CartContext.Provider value={value}>
      {!loading && children}
    </CartContext.Provider>
  )
}

// Custom hook to use cart context
export function useCart() {
  return useContext(CartContext)
}