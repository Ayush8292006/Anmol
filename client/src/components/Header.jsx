import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Search, User, Menu, X, ArrowRight, Phone, MessageCircle, ShieldCheck } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Chakki Atta', path: '/product/atta' },
    { name: 'Our Story', path: '/story' },
    { name: 'Quality & Process', path: '/quality' },
    { name: 'Bulk & Dealer', path: '/bulk' },
    { name: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-40 bg-anmol-cream/95 backdrop-blur-md border-b border-anmol-subtle shadow-xs transition-all">
      {/* Decorative Brand Accent Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-anmol-red via-anmol-gold to-anmol-red opacity-90" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          {/* Brand Logo & Name (Uncrushable, properly constrained) */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            {/* Real Logo Image with explicit height and shrink-0 */}
            <div className="shrink-0 flex items-center justify-center">
              <img
                src="/assets/anmol-logo.png"
                alt="Anmol Logo"
                className="h-10 sm:h-14 w-auto object-contain drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            
            {/* Brand Title */}
            <div className="flex flex-col pl-2 border-l border-anmol-gold/40 shrink-0">
              <span className="font-serif font-black text-base sm:text-xl tracking-tight text-anmol-soil leading-tight">
                OM FOODS
              </span>
              <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-anmol-red leading-none mt-0.5">
                Rooted in Purity
              </span>
              <span className="text-[9px] text-stone-500 hidden md:inline mt-0.5">
                A quality product of OM Foods
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-anmol-red font-semibold bg-anmol-red-light/60'
                    : 'text-anmol-soil hover:text-anmol-red hover:bg-anmol-jute-light/40'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
            {/* Search Button */}
            <Link
              to="/shop"
              className="p-2 text-anmol-soil hover:text-anmol-red hover:bg-anmol-jute-light/60 rounded-full transition-colors active:scale-95"
              title="Search Products"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Desktop Account Link */}
            <Link
              to="/account"
              className="hidden sm:flex items-center p-2 text-anmol-soil hover:text-anmol-red hover:bg-anmol-jute-light/60 rounded-full transition-colors active:scale-95"
              title="My Account"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Responsive Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center justify-center bg-anmol-red hover:bg-anmol-red-dark text-white p-2 sm:px-3.5 sm:py-2 rounded-full font-medium text-sm transition-all shadow-sm hover:shadow active:scale-95"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline sm:ml-1.5 font-semibold">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 sm:static sm:top-auto sm:right-auto sm:ml-1.5 bg-anmol-gold text-anmol-soil text-[10px] sm:text-xs font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-anmol-soil hover:text-anmol-red hover:bg-anmol-jute-light/50 rounded-lg active:scale-95 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-anmol-red" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-anmol-cream border-b border-anmol-subtle px-4 pt-3 pb-6 space-y-4 shadow-xl animate-fade-in">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive(link.path)
                    ? 'bg-anmol-red text-white shadow-xs'
                    : 'text-anmol-soil hover:bg-anmol-jute-light'
                }`}
              >
                <span>{link.name}</span>
                <ArrowRight className="w-4 h-4 opacity-70" />
              </Link>
            ))}
            
            <Link
              to="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-anmol-soil hover:bg-anmol-jute-light"
            >
              <span>Track Orders / Account</span>
              <User className="w-4 h-4 text-anmol-red" />
            </Link>
          </div>

          {/* Quick Contact & WhatsApp in Drawer */}
          <div className="pt-3 border-t border-anmol-subtle space-y-2.5">
            <a
              href="https://wa.me/919241286814"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-bold py-2.5 rounded-xl shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp to Mill: 9241286814</span>
            </a>

            <div className="flex items-center justify-between text-[11px] text-stone-600 px-1">
              <span>FSSAI: <strong>10423150000193</strong></span>
              <span>Barauni, Begusarai, Bihar</span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
