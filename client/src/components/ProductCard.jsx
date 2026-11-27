import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, Check, Sparkles, ImageOff } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ 
  product, 
  onBulkQuote,
  layout = 'auto' // 'auto', 'horizontal', 'grid', 'carousel'
}) {
  const { addToCart } = useCart()
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(
    product.variants.findIndex(v => v.isPopular) !== -1 
      ? product.variants.findIndex(v => v.isPopular) 
      : 0
  )
  const [imgError, setImgError] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const variant = product.variants[selectedVariantIndex] || product.variants[0]
  const isFeed = product.category === 'feed'
  const isAtta = product.id === 'atta'

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, variant, 1)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1400)
  }

  // Calculate live price per kg
  const pricePerKg = variant.weightKg ? Math.round(variant.price / variant.weightKg) : null

  // ==========================================
  // 1. HORIZONTAL ROW CARD (Mobile-Optimized Row Layout)
  // ==========================================
  if (layout === 'horizontal') {
    return (
      <div className={`group rounded-2xl transition-all duration-200 border ${
        isAtta
          ? 'bg-gradient-to-r from-white via-anmol-cream-card to-white border-anmol-gold/60 shadow-xs ring-1 ring-anmol-gold/30'
          : 'bg-white border-anmol-subtle shadow-xs hover:shadow-warm'
      } p-3 flex flex-row gap-3 items-center relative overflow-hidden`}>
        
        {/* Left: Product Thumbnail */}
        <Link
          to={`/product/${product.id}`}
          className="w-24 h-24 sm:w-28 sm:h-28 bg-anmol-cream/60 rounded-xl p-2 shrink-0 relative flex items-center justify-center border border-anmol-subtle/60"
        >
          {isAtta && (
            <span className="absolute top-1 left-1 bg-anmol-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs">
              0% Maida
            </span>
          )}

          {(!imgError && product.images && product.images[0]) ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-contain filter drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-1">
              <span className="font-serif font-bold text-[11px] text-anmol-soil line-clamp-1">
                {product.name}
              </span>
              <span className="text-[8px] text-stone-400 mt-0.5">Photo soon</span>
            </div>
          )}
        </Link>

        {/* Right: Info & Controls */}
        <div className="flex-1 min-w-0 flex flex-col justify-between space-y-1.5">
          <div>
            <div className="flex items-center justify-between text-[10px] text-stone-500">
              <span className="uppercase font-semibold tracking-wider text-anmol-red">
                {product.category === 'human-food' ? 'Human Food' : 'Animal Feed'}
              </span>
              {product.hindiName && (
                <span className="font-devanagari text-[11px] text-stone-600 font-medium">
                  {product.hindiName}
                </span>
              )}
            </div>

            <Link to={`/product/${product.id}`} className="block">
              <h3 className="font-serif font-bold text-sm sm:text-base text-anmol-soil hover:text-anmol-red transition-colors truncate">
                {product.name}
              </h3>
            </Link>
          </div>

          {/* Pack Size Chips (Horizontal compact) */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVariantIndex(idx)}
                className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-md font-medium whitespace-nowrap transition-all ${
                  selectedVariantIndex === idx
                    ? 'bg-anmol-soil text-white font-semibold shadow-xs'
                    : 'bg-anmol-jute-light text-anmol-soil hover:bg-anmol-jute'
                }`}
              >
                {v.weight}
              </button>
            ))}
          </div>

          {/* Price & Add Action */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-base sm:text-lg font-bold font-serif text-anmol-red">
                  ₹{variant.price}
                </span>
                <span className="text-[10px] text-stone-500">
                  /{variant.weight}
                </span>
              </div>
              {pricePerKg && (
                <span className="text-[9px] text-stone-400 block -mt-0.5">
                  ₹{pricePerKg}/kg • GST Incl.
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleAdd}
                className={`flex items-center justify-center gap-1 py-1.5 px-3 rounded-lg font-bold text-xs transition-all shadow-xs active:scale-95 ${
                  isAdded
                    ? 'bg-anmol-green text-white'
                    : 'bg-anmol-red hover:bg-anmol-red-dark text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>+ Add</span>
                  </>
                )}
              </button>

              <Link
                to={`/product/${product.id}`}
                className="p-1.5 rounded-lg border border-stone-200 text-stone-500 hover:text-anmol-red"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    )
  }

  // ==========================================
  // 2. CAROUSEL / HORIZONTAL SHELF CARD
  // ==========================================
  if (layout === 'carousel') {
    return (
      <div className={`shrink-0 w-56 sm:w-64 snap-start group rounded-2xl transition-all duration-300 flex flex-col justify-between border ${
        isAtta
          ? 'bg-gradient-to-b from-white to-anmol-cream-card border-anmol-gold/60 shadow-warm ring-1 ring-anmol-gold/30'
          : 'bg-white border-anmol-subtle shadow-xs hover:shadow-warm'
      } p-3 sm:p-4 relative`}>
        
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
          {isAtta && (
            <span className="bg-anmol-red text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-anmol-gold" />
              Hero
            </span>
          )}
        </div>

        <div>
          {/* Image */}
          <Link
            to={`/product/${product.id}`}
            className="block aspect-square w-full rounded-xl overflow-hidden bg-anmol-cream/60 p-2 relative mb-2.5 transition-transform group-hover:scale-[1.02]"
          >
            {(!imgError && product.images && product.images[0]) ? (
              <img
                src={product.images[0]}
                alt={product.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-2">
                <span className="font-serif font-bold text-xs text-anmol-soil line-clamp-1">
                  {product.name}
                </span>
                <span className="text-[9px] text-stone-400 mt-1">Photo soon</span>
              </div>
            )}
          </Link>

          {/* Meta */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] text-stone-500">
              <span className="uppercase font-semibold tracking-wider text-[9px] text-anmol-soil-muted">
                {product.categoryLabel}
              </span>
              {product.hindiName && (
                <span className="font-devanagari text-[10px] text-anmol-red font-medium">
                  {product.hindiName}
                </span>
              )}
            </div>

            <Link to={`/product/${product.id}`}>
              <h3 className="font-serif font-bold text-sm text-anmol-soil hover:text-anmol-red transition-colors line-clamp-1">
                {product.name}
              </h3>
            </Link>
          </div>

          {/* Pack Size Chips */}
          <div className="mt-2 pt-2 border-t border-anmol-subtle flex gap-1 overflow-x-auto no-scrollbar">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVariantIndex(idx)}
                className={`text-[10px] px-2 py-0.5 rounded font-medium whitespace-nowrap transition-all ${
                  selectedVariantIndex === idx
                    ? 'bg-anmol-soil text-white font-semibold'
                    : 'bg-anmol-jute-light text-anmol-soil hover:bg-anmol-jute'
                }`}
              >
                {v.weight}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-3 pt-2 border-t border-anmol-subtle flex items-center justify-between gap-1">
          <div>
            <span className="text-base font-bold font-serif text-anmol-red block leading-none">
              ₹{variant.price}
            </span>
            <span className="text-[9px] text-stone-400">/{variant.weight}</span>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center justify-center gap-1 py-1.5 px-3 rounded-lg font-bold text-xs transition-all shadow-xs active:scale-95 ${
              isAdded
                ? 'bg-anmol-green text-white'
                : 'bg-anmol-red hover:bg-anmol-red-dark text-white'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            <span>{isAdded ? 'Added' : '+ Add'}</span>
          </button>
        </div>

      </div>
    )
  }

  // ==========================================
  // 3. GRID LAYOUT (Modern 2-column friendly on mobile)
  // ==========================================
  return (
    <div className={`group rounded-2xl transition-all duration-300 flex flex-col justify-between border ${
      isAtta
        ? 'bg-gradient-to-b from-white to-anmol-cream-card border-anmol-gold/60 shadow-xs hover:shadow-warm ring-1 ring-anmol-gold/30'
        : 'bg-white border-anmol-subtle shadow-xs hover:shadow-warm'
    } p-3 sm:p-5 relative`}>
      
      {/* Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {isAtta && (
          <span className="bg-anmol-red text-white text-[9px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-anmol-gold" />
            Hero
          </span>
        )}
      </div>

      <div>
        {/* Product Image Area */}
        <Link
          to={`/product/${product.id}`}
          className="block aspect-square w-full rounded-xl overflow-hidden bg-anmol-cream/60 p-2 sm:p-3 relative mb-2.5 sm:mb-4 transition-transform group-hover:scale-[1.01]"
        >
          {(!imgError && product.images && product.images[0]) ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-contain filter drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 rounded-lg border border-dashed border-anmol-gold/30 bg-anmol-cream">
              <span className="font-serif font-bold text-xs sm:text-base text-anmol-soil line-clamp-1">
                {product.name}
              </span>
              {product.hindiName && (
                <span className="font-devanagari text-[10px] text-stone-500 mt-0.5">
                  {product.hindiName}
                </span>
              )}
              <span className="text-[8px] sm:text-[9px] text-stone-400 mt-1">Photo soon</span>
            </div>
          )}
        </Link>

        {/* Product Meta */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-stone-500">
            <span className="uppercase font-semibold tracking-wider text-[9px] sm:text-[10px] text-anmol-soil-muted truncate">
              {product.categoryLabel}
            </span>
            {product.hindiName && (
              <span className="font-devanagari text-[10px] sm:text-xs text-anmol-red font-medium shrink-0">
                {product.hindiName}
              </span>
            )}
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif font-bold text-sm sm:text-lg text-anmol-soil hover:text-anmol-red transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Variant Pack Size Selector Chips */}
        <div className="mt-2 pt-2 border-t border-anmol-subtle">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVariantIndex(idx)}
                className={`text-[10px] sm:text-xs px-2 py-0.5 rounded font-medium whitespace-nowrap transition-all ${
                  selectedVariantIndex === idx
                    ? 'bg-anmol-soil text-white font-semibold'
                    : 'bg-anmol-jute-light text-anmol-soil hover:bg-anmol-jute'
                }`}
              >
                {v.weight}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing & CTA Actions */}
      <div className="mt-3 pt-2 border-t border-anmol-subtle space-y-2">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-base sm:text-xl font-bold font-serif text-anmol-red">
              ₹{variant.price}
            </span>
            <span className="text-[10px] sm:text-[11px] text-stone-500 ml-1">
              /{variant.weight}
            </span>
          </div>

          <span className="text-[9px] sm:text-[11px] font-medium text-anmol-green hidden sm:inline">
            In Stock
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleAdd}
            className={`flex-1 flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs active:scale-95 ${
              isAdded
                ? 'bg-anmol-green text-white'
                : 'bg-anmol-red hover:bg-anmol-red-dark text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>+ Add</span>
              </>
            )}
          </button>

          {isFeed && (
            <button
              onClick={() => onBulkQuote ? onBulkQuote(product) : window.location.href = '/bulk'}
              className="bg-anmol-jute-light text-anmol-soil text-[10px] sm:text-xs font-semibold py-2 px-2 rounded-xl border border-anmol-gold/40 shrink-0"
              title="Bulk Quote"
            >
              Bulk
            </button>
          )}

          <Link
            to={`/product/${product.id}`}
            className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:text-anmol-red shrink-0"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
