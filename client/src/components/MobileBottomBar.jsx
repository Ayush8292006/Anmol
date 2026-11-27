import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Store, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function MobileBottomBar() {
  const location = useLocation()
  const { totalItems, setIsCartOpen } = useCart()

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Shop', path: '/shop', icon: Store },
    {
      label: 'Cart',
      isCart: true,
      icon: ShoppingBag,
      badge: totalItems
    },
    { label: 'Account', path: '/account', icon: User },
  ]

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-anmol-cream-card/95 backdrop-blur-md border-t border-anmol-subtle shadow-lg px-2 py-2">
      <div className="grid grid-cols-4 items-center">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          if (item.isCart) {
            return (
              <button
                key={item.label}
                onClick={() => setIsCartOpen(true)}
                className="relative flex flex-col items-center justify-center py-1 text-anmol-soil hover:text-anmol-red transition-colors"
              >
                <div className="relative">
                  <Icon className="w-5 h-5 text-anmol-red" />
                  {item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 bg-anmol-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium mt-1 text-anmol-red">
                  {item.label}
                </span>
              </button>
            )
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 transition-colors ${
                isActive ? 'text-anmol-red font-semibold' : 'text-stone-600 hover:text-anmol-soil'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-anmol-red' : 'text-stone-500'}`} />
              <span className="text-[11px] font-medium mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
