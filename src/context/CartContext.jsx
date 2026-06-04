import {createContext, useContext, useEffect, useState, useCallback} from 'react'

const CART_STORAGE_KEY = 'food_party_cart_v1'

const LEGACY_CART_KEY = 'food_selected_dishes_v1'

const loadCartFromStorage = () => {
  try {
    const raw =
      localStorage.getItem(CART_STORAGE_KEY) ||
      localStorage.getItem(LEGACY_CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const CartContext = createContext(null)

export const CartProvider = ({children}) => {
  const [cartIds, setCartIds] = useState(loadCartFromStorage)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartIds))
  }, [cartIds])

  const isInCart = useCallback(id => cartIds.includes(id), [cartIds])

  const addToCart = useCallback(id => {
    setCartIds(prev => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const removeFromCart = useCallback(id => {
    setCartIds(prev => prev.filter(x => x !== id))
  }, [])

  const toggleCart = useCallback(id => {
    setCartIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    )
  }, [])

  const clearCart = useCallback(() => setCartIds([]), [])

  const value = {
    cartIds,
    cartCount: cartIds.length,
    isInCart,
    addToCart,
    removeFromCart,
    toggleCart,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
