import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Search, Phone, Truck, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function Account() {
  const [orderId, setOrderId] = useState('')
  const [phone, setPhone] = useState('')
  const [searched, setSearched] = useState(false)

  const handleTrack = (e) => {
    e.preventDefault()
    setSearched(true)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
          Customer Portal
        </span>
        <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-anmol-soil">
          Track Your Order
        </h1>
        <p className="text-sm text-stone-600">
          Enter your Order ID and registered phone number to view live consignment status direct from Barauni mill.
        </p>
      </div>

      {/* Tracking Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-anmol-subtle shadow-warm max-w-xl mx-auto">
        <form onSubmit={handleTrack} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Order ID *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. OMF-2026-123456"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none uppercase"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Registered Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-anmol-red hover:bg-anmol-red-dark text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all text-xs flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Track Consignment</span>
          </button>
        </form>

        {searched && (
          <div className="mt-6 pt-6 border-t border-stone-100 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-anmol-soil text-sm block">Order #OMF-2026-894120</span>
                <span className="text-stone-500">Destination: Patna, Bihar</span>
              </div>
              <span className="bg-anmol-green/10 text-anmol-green font-bold px-2.5 py-1 rounded-full text-[11px]">
                Packed & Dispatched
              </span>
            </div>

            <div className="bg-anmol-cream p-4 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-anmol-soil font-semibold">
                <Truck className="w-4 h-4 text-anmol-red" />
                <span>Courier: Shiprocket / Delhivery Air (AWB: 981248921)</span>
              </div>
              <p className="text-stone-600 text-[11px]">
                Dispatched from OM FOOD PRODUCTS INDUSTRIES mill warehouse, Industrial Area, Barauni.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Support Box */}
      <div className="bg-anmol-cream-card rounded-2xl p-6 border border-anmol-subtle text-center space-y-2 max-w-xl mx-auto text-xs text-stone-600">
        <span className="font-bold text-anmol-soil block">Need immediate assistance with your dispatch?</span>
        <p>Call our Barauni factory dispatch team directly:</p>
        <a href="tel:9241286814" className="inline-flex items-center gap-1 font-bold text-anmol-red text-sm hover:underline">
          <Phone className="w-4 h-4" />
          <span>9241286814</span>
        </a>
      </div>

    </div>
  )
}
