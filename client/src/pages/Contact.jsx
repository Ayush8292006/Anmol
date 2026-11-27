import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
          We Are Here To Assist You
        </span>
        <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-anmol-soil">
          Contact OM Foods & Anmol Mill
        </h1>
        <p className="text-sm text-stone-600">
          Reach our customer care team or visit our milling plant in Industrial Area, Barauni.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Contact Info (5 cols) */}
        <div className="md:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-anmol-subtle shadow-xs space-y-6">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-xl text-anmol-soil">
              Mill & Registered Office
            </h3>
            <p className="text-xs text-anmol-red font-semibold uppercase tracking-wider">
              OM FOOD PRODUCTS INDUSTRIES
            </p>
          </div>

          <div className="space-y-4 text-xs text-stone-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-anmol-red shrink-0 mt-0.5" />
              <div>
                <strong className="block text-anmol-soil font-bold">Factory Address:</strong>
                <p className="leading-relaxed">
                  Industrial Area, Barauni,<br />
                  Dist. Begusarai, Bihar – 851212
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-anmol-red shrink-0 mt-0.5" />
              <div>
                <strong className="block text-anmol-soil font-bold">Customer Care:</strong>
                <a href="tel:9241286814" className="text-sm font-bold text-anmol-red hover:underline block">
                  9241286814
                </a>
                <span className="text-[11px] text-stone-500">Mon–Sat, 9:00 AM – 7:00 PM IST</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-anmol-red shrink-0 mt-0.5" />
              <div>
                <strong className="block text-anmol-soil font-bold">Email:</strong>
                <a href="mailto:care@omfoods.in" className="hover:underline">
                  care@omfoods.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-anmol-gold-dark shrink-0 mt-0.5" />
              <div>
                <strong className="block text-anmol-soil font-bold">FSSAI License:</strong>
                <span className="font-mono text-stone-800">10423150000193</span>
              </div>
            </div>
          </div>

          {/* Map Preview Box */}
          <div className="pt-2">
            <div className="rounded-2xl overflow-hidden border border-stone-200 h-44 bg-stone-100 flex items-center justify-center text-center p-4">
              <div className="space-y-1">
                <MapPin className="w-6 h-6 text-anmol-red mx-auto" />
                <span className="font-serif font-bold text-xs text-anmol-soil block">
                  Industrial Area, Barauni
                </span>
                <span className="text-[10px] text-stone-500 block">
                  Begusarai District, Bihar 851212
                </span>
                <a
                  href="https://maps.google.com/?q=Industrial+Area+Barauni+Begusarai+Bihar"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[11px] text-anmol-red font-bold underline pt-1"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form (7 cols) */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-anmol-subtle shadow-warm">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-anmol-green mx-auto" />
              <h3 className="font-serif font-bold text-xl text-anmol-soil">Message Sent</h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto">
                Thank you for contacting OM Foods / Anmol. We will get back to your inquiry promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-anmol-soil">
                Send a Message to the Mill
              </h3>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Sharma"
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile"
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Subject</label>
                <input
                  type="text"
                  placeholder="Order query, delivery enquiry, feedback"
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we help you today?"
                  className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-anmol-red focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-anmol-red hover:bg-anmol-red-dark text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  )
}
