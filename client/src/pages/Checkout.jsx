import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const { cart, subtotal, totalWeightKg, remainingForFreeShipping, clearCart } = useCart()
  const [placed, setPlaced] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Bihar',
    pincode: '',
    paymentMethod: 'razorpay'
  })

  // Shipping calculation logic
  const shippingFee = remainingForFreeShipping === 0 || subtotal >= 999 ? 0 : 79
  const orderTotal = subtotal + shippingFee

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    setPlaced(true)
  }

  if (placed) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-anmol-green/10 text-anmol-green rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
            Order Placed Successfully
          </span>
          <h1 className="font-serif font-bold text-3xl text-anmol-soil">
            Dhanyawad! Your Order is Confirmed
          </h1>
          <p className="text-xs text-stone-600 max-w-md mx-auto">
            Order ID: <strong>OMF-2026-{Math.floor(100000 + Math.random() * 900000)}</strong>
          </p>
          <p className="text-sm text-stone-600 max-w-md mx-auto pt-2">
            We will freshly mill and pack your grains at our Barauni mill. Tracking details will be sent to <strong>{formData.phone}</strong>.
          </p>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            onClick={() => clearCart()}
            className="inline-flex items-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-sm"
          >
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <div className="flex items-center gap-2 text-xs text-stone-500">
        <Link to="/shop" className="flex items-center gap-1 hover:text-anmol-red">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </Link>
        <span>/</span>
        <span className="text-anmol-soil font-semibold">Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Checkout Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-anmol-subtle shadow-warm space-y-6">
          <div className="space-y-1">
            <h1 className="font-serif font-bold text-2xl text-anmol-soil">
              Delivery Address & Contact
            </h1>
            <p className="text-xs text-stone-500">
              Orders are dispatched directly from OM Food Products Industries, Barauni, Bihar.
            </p>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Kumar"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Phone Number (For Tracking) *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Email Address (For GST Invoice)</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Street Address, House No., Landmark *</label>
              <textarea
                rows={2}
                required
                placeholder="House/Flat number, road, nearest landmark..."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City / Town *</label>
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">State *</label>
                <input
                  type="text"
                  required
                  placeholder="State"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Pincode *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="6-digit"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="pt-4 border-t border-anmol-subtle space-y-3">
              <label className="block text-xs font-bold text-anmol-soil uppercase tracking-wider">
                Select Payment Method
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                  formData.paymentMethod === 'razorpay'
                    ? 'border-anmol-red bg-anmol-red-light/60 ring-1 ring-anmol-red'
                    : 'border-stone-200 bg-white'
                }`}>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="razorpay"
                      checked={formData.paymentMethod === 'razorpay'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'razorpay' })}
                      className="text-anmol-red"
                    />
                    <div>
                      <span className="block font-bold text-xs text-anmol-soil">Razorpay Secure Online</span>
                      <span className="text-[10px] text-stone-500">UPI, Google Pay, Cards, NetBanking</span>
                    </div>
                  </div>
                </label>

                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                  formData.paymentMethod === 'cod'
                    ? 'border-anmol-red bg-anmol-red-light/60 ring-1 ring-anmol-red'
                    : 'border-stone-200 bg-white'
                }`}>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="text-anmol-red"
                    />
                    <div>
                      <span className="block font-bold text-xs text-anmol-soil">Cash on Delivery</span>
                      <span className="text-[10px] text-stone-500">Pay when grains arrive</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full flex items-center justify-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all text-sm mt-4 disabled:opacity-50"
            >
              <Lock className="w-4 h-4" />
              <span>Confirm & Pay ₹{orderTotal}</span>
            </button>
          </form>
        </div>

        {/* Order Summary (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-anmol-subtle shadow-xs space-y-4">
          <h2 className="font-serif font-bold text-lg text-anmol-soil border-b border-stone-100 pb-3">
            Order Summary ({cart.length} items)
          </h2>

          <div className="divide-y divide-stone-100 max-h-72 overflow-y-auto pr-1 space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-anmol-cream rounded-lg p-1 shrink-0 flex items-center justify-center border border-stone-200">
                    <img src={item.image} alt="" className="max-h-full max-w-full object-contain" />
                  </div>
                  <div>
                    <span className="font-bold text-anmol-soil block line-clamp-1">{item.title}</span>
                    <span className="text-[11px] text-stone-500">{item.variant} × {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-anmol-soil">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-200 pt-3 space-y-1.5 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Total Weight:</span>
              <span className="font-semibold text-anmol-soil">{totalWeightKg} kg</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping (Weight & Zone):</span>
              <span className={shippingFee === 0 ? 'text-anmol-green font-bold' : ''}>
                {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-bold text-anmol-soil">
              <span>Order Total (GST Included):</span>
              <span className="font-serif text-lg text-anmol-red">₹{orderTotal}</span>
            </div>
          </div>

          <div className="p-3 bg-anmol-cream rounded-xl text-[11px] text-stone-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-anmol-green shrink-0" />
            <span>Razorpay 256-bit encryption • Direct mill guarantee</span>
          </div>
        </div>

      </div>

    </div>
  )
}
