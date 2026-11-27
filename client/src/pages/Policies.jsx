import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShieldCheck, AlertCircle } from 'lucide-react'

export default function Policies() {
  const { type = 'shipping' } = useParams()

  const tabs = [
    { id: 'shipping', label: 'Shipping & Delivery' },
    { id: 'refund', label: 'Return & Replacement' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Service' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Policy Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-anmol-subtle pb-4 overflow-x-auto">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={`/policies/${tab.id}`}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              type === tab.id
                ? 'bg-anmol-soil text-white shadow-xs'
                : 'bg-anmol-cream text-stone-600 hover:bg-anmol-jute-light'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {/* Owner Review Alert */}
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block font-bold">[OWNER TO REVIEW & CONFIRM WITH CA/LEGAL COUNSEL]</strong>
          <p>
            These drafted policy terms fulfill standard Razorpay / payment gateway compliance for online food grocery businesses. Please verify the replacement window and shipping transit times.
          </p>
        </div>
      </div>

      {/* Policy Content Body */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-anmol-subtle shadow-warm space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed">
        
        {type === 'shipping' && (
          <div className="space-y-4">
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-anmol-soil">
              Shipping & Delivery Policy
            </h1>
            <p>
              At <strong>OM FOOD PRODUCTS INDUSTRIES (OM Foods / Anmol)</strong>, we are committed to delivering fresh, wholesome flour and food staples directly from our mill in Barauni, Begusarai, Bihar to all serviceable pincodes across India.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">1. Order Processing Time</h3>
            <p>
              All orders are freshly packed and handed over to our verified courier partners (such as Shiprocket, Delhivery, or regional transport) within <strong>24 to 48 working hours</strong> from payment confirmation.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">2. Estimated Delivery Time</h3>
            <p>
              Standard PAN India transit time is <strong>4 to 7 business days</strong> depending on delivery distance from Bihar. Heavy bulk bag consignments (25 kg / 50 kg) may take 6 to 9 days via surface road transport.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">3. Shipping Rates & Free Threshold</h3>
            <p>
              Shipping is calculated at checkout based on package weight and postal zone. We offer <strong>FREE Shipping</strong> on retail cart values exceeding <strong>₹999</strong>.
            </p>
          </div>
        )}

        {type === 'refund' && (
          <div className="space-y-4">
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-anmol-soil">
              Return, Replacement & Refund Policy
            </h1>
            <p className="bg-stone-50 p-3 rounded-xl border border-stone-200">
              <strong>Food Safety Notice:</strong> Due to strict FSSAI hygiene guidelines for edible grain and flour items, opened or unsealed bags cannot be returned or resold.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">1. Damaged or Wrong Item Replacement</h3>
            <p>
              If your package arrives physically damaged during transit, torn, or if you receive an incorrect product, we provide a <strong>100% free replacement or refund</strong>.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">2. How to Claim</h3>
            <p>
              Please notify us within <strong>48 hours</strong> of package delivery by sending photos of the damaged outer bag and shipping label to our Customer Care via WhatsApp at <strong>9241286814</strong> or email at <strong>care@omfoods.in</strong>.
            </p>
            <h3 className="font-bold text-anmol-soil text-base pt-2">3. Refund Processing</h3>
            <p>
              Approved refunds are credited to the original payment source (UPI / Card / NetBanking) within 5–7 business days via our payment gateway.
            </p>
          </div>
        )}

        {type === 'privacy' && (
          <div className="space-y-4">
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-anmol-soil">
              Privacy Policy
            </h1>
            <p>
              OM FOOD PRODUCTS INDUSTRIES respects your privacy. We collect customer name, shipping address, contact number, and email strictly for processing e-commerce orders, generating legal GST tax invoices, and delivering via logistics providers.
            </p>
            <p>
              We do not sell, rent, or trade your personal information to third parties. All financial payment details are handled securely by Razorpay under 256-bit encryption; we do not store debit/credit card numbers on our servers.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4">
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-anmol-soil">
              Terms & Conditions
            </h1>
            <p>
              Welcome to omfoods.in. By placing an order with OM FOOD PRODUCTS INDUSTRIES (Anmol brand), you agree to these terms:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>All retail prices shown include applicable Goods and Services Tax (GST).</li>
              <li>Product availability and prices are subject to change without prior notice.</li>
              <li>All disputes are subject to the exclusive jurisdiction of the competent courts in Begusarai, Bihar.</li>
            </ul>
          </div>
        )}

      </div>

    </div>
  )
}
