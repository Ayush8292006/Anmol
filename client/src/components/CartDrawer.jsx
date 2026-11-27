import React from 'react'
import { Link } from 'react-router-dom'
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalWeightKg,
    FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping
  } = useCart()

  if (!isCartOpen) return null

  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-anmol-cream border-l border-anmol-subtle shadow-2xl flex flex-col">
          
          {/* Drawer Header */}
          <div className="px-6 py-4 bg-anmol-soil text-white flex items-center justify-between border-b border-anmol-gold/30">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-anmol-gold" />
              <h2 className="font-serif font-bold text-lg tracking-wide">Your Fresh Cart</h2>
              <span className="text-xs bg-anmol-gold text-anmol-soil font-bold px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-anmol-gold-light/70 px-6 py-3 border-b border-anmol-gold/20">
            <div className="flex items-center justify-between text-xs font-medium text-anmol-soil mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-anmol-red shrink-0" />
                {remainingForFreeShipping === 0 ? (
                  <strong className="text-anmol-green font-semibold">🎉 You unlocked FREE Delivery!</strong>
                ) : (
                  <span>
                    Add <strong className="text-anmol-red">₹{remainingForFreeShipping}</strong> more for free PAN-India shipping
                  </span>
                )}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-stone-200/80 rounded-full h-2 overflow-hidden">
              <div
                className="bg-anmol-red h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 divide-y divide-anmol-gold/20">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-anmol-jute-light flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-10 h-10 text-anmol-soil/40" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-anmol-soil">Your cart is empty</h3>
                  <p className="text-sm text-stone-500 max-w-xs mx-auto">
                    Experience pure stone-ground taste direct from OM Foods mill.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 bg-anmol-red text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-anmol-red-dark transition-colors shadow-sm"
                >
                  <span>Explore Chakki Atta</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-4">
                  {/* Item Image */}
                  <div className="w-20 h-24 bg-white rounded-lg border border-anmol-subtle p-2 shrink-0 flex items-center justify-center shadow-xs">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif font-bold text-sm text-anmol-soil line-clamp-1">
                            {item.title}
                          </h4>
                          {item.hindiTitle && (
                            <span className="text-xs text-stone-500 font-devanagari">
                              {item.hindiTitle}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-anmol-red p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-anmol-jute-light text-anmol-soil">
                          {item.variant}
                        </span>
                        <span className="text-xs text-stone-500">
                          (₹{item.price} / pack)
                        </span>
                      </div>
                    </div>

                    {/* Stepper & Line Price */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden shadow-xs">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-anmol-jute-light text-stone-600 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-anmol-soil">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-anmol-jute-light text-stone-600 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="font-bold text-sm text-anmol-red">
                          ₹{item.price * item.quantity}
                        </div>
                        <span className="text-[10px] text-stone-400">GST Incl.</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer with Order Breakdown */}
          {cart.length > 0 && (
            <div className="bg-white border-t border-anmol-subtle p-6 space-y-4 shadow-lg">
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Total Order Weight:</span>
                  <span className="font-semibold text-anmol-soil">{totalWeightKg} kg</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal (Inclusive of GST):</span>
                  <span className="font-bold text-base text-anmol-soil">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Shipping:</span>
                  <span>
                    {remainingForFreeShipping === 0 ? (
                      <span className="text-anmol-green font-semibold">FREE</span>
                    ) : (
                      'Calculated at checkout'
                    )}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500">
                <ShieldCheck className="w-4 h-4 text-anmol-green" />
                <span>100% Secure Razorpay & Direct Mill Guarantee</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
