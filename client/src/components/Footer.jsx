import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react'

export default function Footer() {
  const whatsappUrl = `https://wa.me/919241286814?text=${encodeURIComponent('Namaste OM Foods / Anmol, I would like to enquire about your products.')}`

  return (
    <footer className="bg-anmol-soil text-stone-200 pt-16 pb-24 lg:pb-12 border-t-4 border-anmol-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand & Factory Info (Columns 1 & 2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/anmol-logo.png"
                alt="Anmol Logo"
                className="h-14 w-auto bg-white/95 rounded-lg p-1.5"
              />
              <div>
                <h3 className="font-serif font-bold text-xl text-white tracking-wide">
                  OM FOOD PRODUCTS INDUSTRIES
                </h3>
                <p className="text-xs text-anmol-gold font-medium uppercase tracking-wider">
                  Rooted in Purity
                </p>
                <p className="text-[11px] text-stone-400">
                  A quality product of OM Foods
                </p>
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed pr-4">
              Wheat product manufacturers committed to traditional slow stone grinding. From the fertile soil of the Gangetic plains to your home, delivering 100% whole grain purity with zero compromise.
            </p>

            {/* FSSAI Badge & Veg Mark */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-stone-900/80 border border-anmol-gold/30 px-3 py-1.5 rounded-lg text-xs">
                <ShieldCheck className="w-4 h-4 text-anmol-gold" />
                <div>
                  <span className="block text-[10px] text-stone-400 leading-none">FSSAI Lic. No.</span>
                  <span className="font-mono font-bold text-white tracking-wide">10423150000193</span>
                </div>
              </div>

              {/* 100% Vegetarian Mark */}
              <div className="flex items-center gap-2 bg-stone-900/80 border border-anmol-green/40 px-3 py-1.5 rounded-lg text-xs">
                <span className="w-3.5 h-3.5 border-2 border-anmol-green flex items-center justify-center p-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-anmol-green block"></span>
                </span>
                <span className="text-stone-300 text-[11px] font-medium">100% Vegetarian</span>
              </div>
            </div>

            {/* WhatsApp Quick Chat */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Mill on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links: Human Food Products */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-anmol-gold tracking-wider uppercase">
              Human Food
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/product/atta" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Chakki Fresh Atta</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">आटा</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Fine Maida</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">मैदा</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Roasted Sattu</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">सत्तू</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Wheat Daliya</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">दलिया</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Pure Edible Oil</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">तेल</span>
                </Link>
              </li>
            </ul>

            <h4 className="font-serif font-bold text-sm text-anmol-gold tracking-wider uppercase pt-4">
              Cattle Feed & Bran
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Khalli (Oil-Cake)</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">खल्ली</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Chokar (Wheat Bran)</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">चोकर</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Bhussi (Husk)</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">भूसी</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-anmol-gold transition-colors flex items-center justify-between">
                  <span>Ghatta Feed</span>
                  <span className="text-[10px] text-stone-500 font-devanagari">घट्टा</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-anmol-gold tracking-wider uppercase">
              Company & Help
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/story" className="hover:text-anmol-gold transition-colors">Our Story & Heritage</Link>
              </li>
              <li>
                <Link to="/quality" className="hover:text-anmol-gold transition-colors">Quality & Chakki Process</Link>
              </li>
              <li>
                <Link to="/bulk" className="hover:text-anmol-gold transition-colors font-semibold text-anmol-gold">Bulk / Dealer Enquiries</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-anmol-gold transition-colors">Contact Mill & Office</Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-anmol-gold transition-colors">Track Order / My Account</Link>
              </li>
            </ul>

            <h4 className="font-serif font-bold text-sm text-anmol-gold tracking-wider uppercase pt-4">
              Policies
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/policies/shipping" className="hover:text-anmol-gold transition-colors">Shipping & Delivery Policy</Link>
              </li>
              <li>
                <Link to="/policies/refund" className="hover:text-anmol-gold transition-colors">Return & Replacement Policy</Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="hover:text-anmol-gold transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-anmol-gold transition-colors">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Factory Address */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-anmol-gold tracking-wider uppercase">
              Mill Location & Care
            </h4>
            
            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-anmol-red shrink-0 mt-0.5" />
                <span>
                  <strong>OM FOOD PRODUCTS INDUSTRIES</strong><br />
                  Industrial Area, Barauni,<br />
                  Dist. Begusarai, Bihar – 851212
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-anmol-red shrink-0" />
                <div>
                  <span className="block text-[10px] text-stone-400">Customer Helpline:</span>
                  <a href="tel:9241286814" className="font-bold text-white hover:text-anmol-gold">
                    9241286814
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-anmol-red shrink-0" />
                <div>
                  <span className="block text-[10px] text-stone-400">Orders & Inquiries:</span>
                  <a href="mailto:care@omfoods.in" className="text-white hover:text-anmol-gold">
                    care@omfoods.in
                  </a>
                </div>
              </div>
            </div>

            {/* Payment security assurance */}
            <div className="pt-2 border-t border-stone-800 text-[11px] text-stone-400 space-y-1">
              <span className="font-medium text-stone-300">100% Safe Payments:</span>
              <p>Razorpay UPI, Cards, NetBanking, COD (where enabled)</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & CA / Legal Notice */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} OM FOOD PRODUCTS INDUSTRIES. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>FSSAI: 10423150000193</span>
            <span>•</span>
            <span>Barauni, Bihar – 851212</span>
            <span>•</span>
            <span className="text-anmol-gold font-medium">Rooted in Purity</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
