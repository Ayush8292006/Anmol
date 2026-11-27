import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, ShieldCheck, Check, Sparkles, ImageOff } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, onBulkQuote }) {
  const { addToCart } = useCart()
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0)
  const [imgError, setImgError] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const variant = product.variants[selectedVariantIndex] || product.variants[0]
  const isFeed = product.category === 'feed'
  const isAtta = product.id === 'atta'

  const handleAdd = () => {
    addToCart(product, variant, 1)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1400)
  }

  // Calculate live price per kg
  const pricePerKg = variant.weightKg ? Math.round(variant.price / variant.weightKg) : null

  return (
    <div className={`group rounded-2xl transition-all duration-300 flex flex-col justify-between border ${
      isAtta
        ? 'bg-gradient-to-b from-white to-anmol-cream-card border-anmol-gold/50 shadow-warm hover:shadow-warm-hover ring-1 ring-anmol-gold/30'
        : 'bg-white border-anmol-subtle shadow-xs hover:shadow-warm'
    } p-4 sm:p-5 relative`}>
      
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
        {isAtta && (
          <span className="bg-anmol-red text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-anmol-gold" />
            Hero Product
          </span>
        )}
        {variant.bulkBag && (
          <span className="bg-anmol-soil text-anmol-jute-light text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">
            Direct Mill Bag
          </span>
        )}
      </div>

      <div>
        {/* Product Image Area */}
        <Link
          to={`/product/${product.id}`}
          className="block aspect-[4/3] sm:aspect-square w-full rounded-xl overflow-hidden bg-anmol-cream/60 p-3 relative mb-4 transition-transform group-hover:scale-[1.01]"
        >
          {(!imgError && product.images && product.images[0]) ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            /* Clean Honest Neutral Placeholder (Section 4) */
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 rounded-lg border-2 border-dashed border-anmol-gold/30 bg-anmol-cream">
              <span className="font-serif font-bold text-base text-anmol-soil">
                {product.name}
              </span>
              {product.hindiName && (
                <span className="font-devanagari text-xs text-stone-500 mt-0.5">
                  {product.hindiName}
                </span>
              )}
              <div className="mt-3 flex items-center gap-1 text-[11px] font-medium text-stone-400 bg-white/80 px-2 py-0.5 rounded border border-stone-200">
                <ImageOff className="w-3 h-3 text-stone-400" />
                <span>Photo coming soon</span>
              </div>
              <span className="text-[9px] text-stone-400 mt-1 font-mono">
                /assets/products/{product.id}/1.jpg
              </span>
            </div>
          )}
        </Link>

        {/* Product Meta */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="uppercase font-medium tracking-wider text-[10px] text-anmol-soil-muted">
              {product.categoryLabel}
            </span>
            {product.hindiName && (
              <span className="font-devanagari text-xs text-anmol-red font-medium">
                {product.hindiName}
              </span>
            )}
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif font-bold text-base sm:text-lg text-anmol-soil hover:text-anmol-red transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.tagline || product.description}
          </p>
        </div>

        {/* Variant Pack Size Selector Chips */}
        <div className="mt-3 pt-3 border-t border-anmol-subtle">
          <label className="block text-[11px] font-semibold text-stone-600 mb-1.5">
            Select Pack Size:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {product.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVariantIndex(idx)}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedVariantIndex === idx
                    ? 'bg-anmol-soil text-white shadow-xs font-semibold'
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
      <div className="mt-4 pt-3 border-t border-anmol-subtle space-y-3">
        {/* Live Price Calculation */}
        <div className="flex items-baseline justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-bold font-serif text-anmol-red">
                ₹{variant.price}
              </span>
              <span className="text-[11px] text-stone-500">
                / {variant.weight}
              </span>
            </div>
            {pricePerKg && (
              <span className="text-[10px] text-stone-500 block">
                (≈ ₹{pricePerKg}/kg • Incl. GST)
              </span>
            )}
          </div>

          <span className="text-[11px] font-medium text-anmol-green flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-anmol-green"></span>
            In Stock
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleAdd}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-xs active:scale-95 ${
              isAdded
                ? 'bg-anmol-green text-white'
                : 'bg-anmol-red hover:bg-anmol-red-dark text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          {isFeed && (
            <button
              onClick={() => onBulkQuote ? onBulkQuote(product) : window.location.href = '/bulk'}
              className="bg-anmol-jute-light hover:bg-anmol-jute text-anmol-soil text-xs font-semibold py-2.5 px-2.5 rounded-xl border border-anmol-gold/40 transition-colors shrink-0"
              title="Request Wholesale Bulk Quote"
            >
              Bulk Quote
            </button>
          )}

          <Link
            to={`/product/${product.id}`}
            className="p-2.5 rounded-xl border border-stone-200 hover:border-anmol-red text-stone-600 hover:text-anmol-red transition-colors shrink-0"
            title="View Details"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
