import React, { useState } from 'react'
import { Building2, Phone, CheckCircle2, Send, MessageCircle } from 'lucide-react'
import { PRODUCTS } from '../data/products'

export default function BulkEnquiry() {
  const [formData, setFormData] = useState({
    name: '',
    firmName: '',
    gstNumber: '',
    phone: '',
    email: '',
    city: '',
    state: 'Bihar',
    productId: 'atta',
    quantityBags: '100 Bags (25/50 kg)',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Prepare WhatsApp message link
    const waText = `*Wholesale / Dealer Enquiry - OM Foods*
*Name:* ${formData.name}
*Firm:* ${formData.firmName || 'Individual/Trader'}
*GST:* ${formData.gstNumber || 'Not provided'}
*Phone:* ${formData.phone}
*City:* ${formData.city}, ${formData.state}
*Product:* ${formData.productId}
*Estimated Qty:* ${formData.quantityBags}
*Notes:* ${formData.message || 'Please send wholesale quotation.'}`

    const waUrl = `https://wa.me/919241286814?text=${encodeURIComponent(waText)}`

    // Mark submitted and redirect/prompt WhatsApp
    setSubmitted(true)
    window.open(waUrl, '_blank')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-anmol-soil text-anmol-gold text-xs font-bold px-3 py-1 rounded-full">
          <Building2 className="w-3.5 h-3.5" />
          <span>Direct Mill-Gate Wholesale Supply</span>
        </div>
        <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-anmol-soil">
          Dealer & Bulk Orders Enquiry
        </h1>
        <p className="text-sm text-stone-600">
          Supplying 25 kg & 50 kg PP bags of Chakki Atta, Fine Maida, Chokar Bran, and Cattle Khalli across Bihar and PAN India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Direct Mill Perks (5 cols) */}
        <div className="md:col-span-5 space-y-6 bg-white p-6 rounded-3xl border border-anmol-subtle shadow-xs">
          <div className="rounded-2xl overflow-hidden border border-stone-200">
            <img
              src="/assets/pack-bulk-bag.jpg"
              alt="OM Foods Bulk 25kg Bag"
              className="w-full h-48 object-contain bg-anmol-cream p-2"
            />
          </div>

          <div className="space-y-3 text-xs text-stone-700">
            <h3 className="font-serif font-bold text-base text-anmol-soil">
              Wholesale Advantage:
            </h3>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-anmol-green shrink-0 mt-0.5" />
              <span>Direct factory invoice with 100% compliant GST input credit.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-anmol-green shrink-0 mt-0.5" />
              <span>Full Truck Load (FTL) and Part Truck Load (PTL) dispatch arrangements.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-anmol-green shrink-0 mt-0.5" />
              <span>Consistent grade: High water absorption index for commercial tandoors and sweetmakers.</span>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
            <span className="text-stone-500">Urgent Wholesale Helpline:</span>
            <a href="tel:9241286814" className="font-bold text-anmol-red hover:underline">
              9241286814
            </a>
          </div>
        </div>

        {/* Right Side: Form (7 cols) */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-anmol-subtle shadow-warm">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-anmol-green/10 rounded-full flex items-center justify-center mx-auto text-anmol-green">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-anmol-soil">
                Enquiry Received!
              </h3>
              <p className="text-sm text-stone-600 max-w-sm mx-auto">
                Thank you, {formData.name}. Our commercial sales desk at Barauni mill has received your request and is opening WhatsApp to share the rate sheet.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-anmol-red font-semibold underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Firm / Business Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Krishna Traders / Dairy Farm"
                    value={formData.firmName}
                    onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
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
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    GSTIN (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10AAAAA0000A1Z5"
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Product of Interest *
                  </label>
                  <select
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.hindiName})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Estimated Quantity *
                  </label>
                  <select
                    value={formData.quantityBags}
                    onChange={(e) => setFormData({ ...formData, quantityBags: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  >
                    <option value="25-50 Bags (Sample lot)">25–50 Bags (Sample Lot)</option>
                    <option value="100-200 Bags (Partial truck)">100–200 Bags (Partial Truck)</option>
                    <option value="500+ Bags (Full Truckload)">500+ Bags (Full Truckload / FTL)</option>
                    <option value="Monthly Contract Supply">Regular Monthly Contract</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Begusarai, Patna, Ranchi"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Specific Requirements / Remarks
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your delivery timeline or packaging specifications..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all active:scale-[0.99] text-sm"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Submit & Connect on WhatsApp</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  )
}
