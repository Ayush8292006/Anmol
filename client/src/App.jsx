import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'

import AnnouncementBar from './components/AnnouncementBar'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import MobileBottomBar from './components/MobileBottomBar'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Story from './pages/Story'
import Quality from './pages/Quality'
import BulkEnquiry from './pages/BulkEnquiry'
import Contact from './pages/Contact'
import Policies from './pages/Policies'
import Checkout from './pages/Checkout'
import Account from './pages/Account'

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-anmol-cream text-anmol-soil font-sans">
        {/* Global Announcement */}
        <AnnouncementBar />

        {/* Global Header */}
        <Header />

        {/* Dynamic Page Content */}
        <main className="flex-1 pb-16 lg:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/story" element={<Story />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/bulk" element={<BulkEnquiry />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policies/:type" element={<Policies />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </main>

        {/* Global Slide-In Cart Drawer */}
        <CartDrawer />

        {/* Global Mobile Bottom App Bar */}
        <MobileBottomBar />

        {/* Global Footer */}
        <Footer />
      </div>
    </CartProvider>
  )
}
