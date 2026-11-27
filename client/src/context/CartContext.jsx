import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('omfoods_cart')
      return saved ? JSON.parse(saved) : [
        // Seed initial sample item so user can see it right away
        {
          id: 'atta-5kg',
          productId: 'atta',
          title: 'Anmol Chakki Fresh Atta',
          hindiTitle: 'चक्की फ्रेश आटा',
          variant: '5 kg',
          price: 160,
          quantity: 1,
          image: '/assets/pack-front-clean.png',
          unitWeightKg: 5
        }
      ]
    } catch {
      return []
    }
  })

  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('omfoods_cart', JSON.stringify(cart))
    } catch (e) {
      console.error('Failed to save cart to localStorage', e)
    }
  }, [cart])

  const addToCart = (product, variant, qty = 1) => {
    const itemId = `${product.id}-${variant.weight}`
    setCart(prev => {
      const existing = prev.find(item => item.id === itemId)
      if (existing) {
        return prev.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + qty } : item
        )
      } else {
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            title: product.name,
            hindiTitle: product.hindiName || '',
            variant: variant.weight,
            price: variant.price,
            quantity: qty,
            image: product.image || '/assets/pack-front-clean.png',
            unitWeightKg: variant.weightKg || 1
          }
        ]
      }
    })
    setIsCartOpen(true)
  }

  const updateQuantity = (itemId, delta) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean)
    )
  }

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId))
  }

  const clearCart = () => setCart([])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const totalWeightKg = cart.reduce((sum, item) => sum + ((item.unitWeightKg || 1) * item.quantity), 0)

  // Free shipping threshold
  const FREE_SHIPPING_THRESHOLD = 999
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        totalWeightKg,
        isCartOpen,
        setIsCartOpen,
        FREE_SHIPPING_THRESHOLD,
        remainingForFreeShipping
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
