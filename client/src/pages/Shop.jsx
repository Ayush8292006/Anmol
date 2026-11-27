import React, { useState } from 'react'
import { Search, Filter, Sparkles } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('horizontal') // 'horizontal' or 'grid'

  const filtered = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.hindiName?.includes(searchQuery) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.variants[0].price - b.variants[0].price
    }
    if (sortBy === 'price-high') {
      return b.variants[0].price - a.variants[0].price
    }
    return 0 // featured order
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="border-b border-anmol-subtle pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
          PAN India Delivery
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-anmol-soil">
          All Products & Grains
        </h1>
        <p className="text-sm text-stone-600 max-w-xl">
          Order 100% whole wheat chakki atta, fine maida, sattu, and cattle feed directly from OM Foods mill.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-anmol-subtle shadow-xs">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: 'all', label: 'All Products (9)' },
            { id: 'human-food', label: 'Human Food (5)' },
            { id: 'feed', label: 'Feed & By-products (4)' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === tab.id
                  ? 'bg-anmol-soil text-white shadow-xs'
                  : 'bg-anmol-cream text-stone-700 hover:bg-anmol-jute-light'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search atta, maida, sattu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-anmol-cream border border-anmol-subtle rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-anmol-red"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs font-medium text-stone-700 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* View Switcher for Mobile */}
      <div className="flex items-center justify-between text-xs sm:hidden px-1">
        <span className="text-stone-500 font-medium">Showing {filtered.length} products</span>
        <div className="flex items-center gap-1 bg-white border border-anmol-subtle p-0.5 rounded-lg">
          <button
            onClick={() => setViewMode('horizontal')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
              viewMode === 'horizontal' ? 'bg-anmol-red text-white' : 'text-stone-600'
            }`}
          >
            ☰ Horizontal
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
              viewMode === 'grid' ? 'bg-anmol-red text-white' : 'text-stone-600'
            }`}
          >
            ▦ 2-Col
          </button>
        </div>
      </div>

      {/* Product List / Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <p className="font-serif font-bold text-lg text-anmol-soil">No products match your search</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="text-xs text-anmol-red font-semibold hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === 'horizontal' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} layout="horizontal" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} layout="grid" />
          ))}
        </div>
      )}

      {/* Bulk Section Reminder */}
      <div className="p-6 rounded-2xl bg-anmol-jute-light border border-anmol-gold/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-serif font-bold text-base text-anmol-soil">
            Looking for 25 kg / 50 kg Wholesale bags?
          </h3>
          <p className="text-xs text-stone-600">
            We provide wholesale supply directly from Barauni with GST invoice and freight arrangements.
          </p>
        </div>
        <a
          href="/bulk"
          className="bg-anmol-soil hover:bg-stone-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl shrink-0 transition-colors"
        >
          Request Bulk Quote
        </a>
      </div>

    </div>
  )
}
