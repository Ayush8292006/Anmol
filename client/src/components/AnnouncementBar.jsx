import React, { useState, useEffect } from 'react'
import { Truck, ShieldCheck, Phone, Sparkles } from 'lucide-react'

export default function AnnouncementBar() {
  const announcements = [
    {
      icon: Truck,
      text: "🌾 PAN India Delivery Direct from Barauni Mill",
      highlight: "Free Shipping on ₹999+"
    },
    {
      icon: Sparkles,
      text: "100% Chakki Fresh Atta • 0% Maida Guaranteed",
      highlight: "Fresh Milling"
    },
    {
      icon: ShieldCheck,
      text: "FSSAI Lic. 10423150000193 • Barauni, Begusarai",
      highlight: "Certified Pure"
    },
    {
      icon: Phone,
      text: "Helpline & Bulk Orders: 9241286814",
      highlight: "Call / WhatsApp"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [announcements.length])

  const current = announcements[currentIndex]
  const Icon = current.icon

  return (
    <div className="bg-anmol-soil text-anmol-jute-light text-[11px] sm:text-xs font-medium h-8 sm:h-9 px-3 flex items-center justify-center overflow-hidden border-b border-anmol-gold/25 relative z-50">
      
      {/* Mobile: Strictly Single Line with Smooth Cross-fade Transition */}
      <div className="sm:hidden w-full flex items-center justify-center text-center">
        <div 
          key={currentIndex} 
          className="flex items-center justify-center gap-1.5 whitespace-nowrap overflow-hidden text-ellipsis px-1 transition-opacity duration-300"
        >
          <Icon className="w-3.5 h-3.5 text-anmol-gold shrink-0" />
          <span className="truncate text-stone-200">
            {current.text}
          </span>
          <span className="text-anmol-gold font-bold shrink-0 text-[10px] bg-anmol-gold/15 px-1.5 py-0.5 rounded">
            {current.highlight}
          </span>
        </div>
      </div>

      {/* Desktop: Full wide layout */}
      <div className="hidden sm:flex max-w-7xl w-full mx-auto items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="w-3.5 h-3.5 text-anmol-gold shrink-0" />
          <span>PAN India Delivery Direct from our Chakki Mill in Barauni, Bihar</span>
          <span className="text-anmol-gold/60">•</span>
          <span className="text-anmol-gold font-semibold">Free shipping on orders above ₹999</span>
        </div>
        
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-stone-300">
            <ShieldCheck className="w-3.5 h-3.5 text-anmol-gold shrink-0" />
            FSSAI: 10423150000193
          </span>
          <span className="text-stone-500">|</span>
          <a 
            href="tel:9241286814" 
            className="flex items-center gap-1 hover:text-anmol-gold transition-colors font-medium text-stone-200"
          >
            <Phone className="w-3 h-3 text-anmol-gold shrink-0" />
            <span>Care: 9241286814</span>
          </a>
        </div>
      </div>

    </div>
  )
}
