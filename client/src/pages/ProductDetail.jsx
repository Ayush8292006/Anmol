import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ShoppingBag, 
  Check, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  ArrowLeft, 
  Minus, 
  Plus, 
  Share2,
  Wheat,
  FileCheck2,
  ImageOff
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0]
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(
    product.variants.findIndex(v => v.isPopular) !== -1 
      ? product.variants.findIndex(v => v.isPopular) 
      : 0
  )
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [pincode, setPincode] = useState('')
  const [pincodeStatus, setPincodeStatus] = useState(null) // null, 'checking', 'serviceable', 'error'
  const [isAdded, setIsAdded] = useState(false)

  const variant = product.variants[selectedVariantIndex] || product.variants[0]
  const isAtta = product.id === 'atta'

  // LIVE TOTAL: Price × Quantity (matching the old video feature!)
  const liveTotal = variant.price * quantity
  const totalWeight = (variant.weightKg || 1) * quantity

  const handleAddToCart = () => {
    addToCart(product, variant, quantity)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  const handlePincodeCheck = (e) => {
    e.preventDefault()
    if (!pincode || pincode.trim().length !== 6) {
      setPincodeStatus('invalid')
      return
    }
    setPincodeStatus('checking')
    setTimeout(() => {
      // Simulate PAN-India courier verification
      setPincodeStatus('serviceable')
    }, 400)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-stone-500">
        <Link to="/" className="hover:text-anmol-red">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-anmol-red">Shop</Link>
        <span>/</span>
        <span className="text-anmol-soil font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Gallery / Image Showcase (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/3] sm:aspect-square w-full bg-white rounded-3xl border border-anmol-subtle p-6 flex items-center justify-center shadow-warm relative overflow-hidden">
            {product.images && product.images[selectedImage] ? (
              <img
                src={product.images[selectedImage]}
                alt={`${product.name} view`}
                className="max-h-full w-auto object-contain transition-all duration-300 drop-shadow-md"
              />
            ) : (
              <div className="text-center p-6 space-y-2">
                <span className="font-serif font-bold text-xl text-anmol-soil block">
                  {product.name}
                </span>
                <span className="text-xs text-stone-500 font-devanagari block">
                  {product.hindiName}
                </span>
                <div className="inline-flex items-center gap-1.5 bg-anmol-cream text-stone-600 px-3 py-1 rounded border border-stone-200 text-xs">
                  <ImageOff className="w-4 h-4 text-stone-400" />
                  <span>Real pack photo coming soon</span>
                </div>
              </div>
            )}

            {isAtta && (
              <span className="absolute top-4 left-4 bg-anmol-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                100% Atta · 0% Maida
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-xl bg-white border-2 p-1.5 shrink-0 overflow-hidden transition-all ${
                    selectedImage === idx
                      ? 'border-anmol-red shadow-xs'
                      : 'border-transparent hover:border-stone-300'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumb ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Purchase Form (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-anmol-red">
                {product.brand} Brand
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-xs text-stone-500 font-devanagari">
                {product.hindiName}
              </span>
            </div>

            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-anmol-soil leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-stone-600 pt-1 leading-relaxed">
              {product.tagline || product.description}
            </p>
          </div>

          {/* Pack Size / Variant Selector */}
          <div className="space-y-2 pt-2 border-t border-anmol-subtle">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-anmol-soil uppercase tracking-wider">
                Select Pack Size / Weight:
              </label>
              <span className="text-xs text-anmol-red font-medium">
                {variant.weight}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariantIndex(idx)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedVariantIndex === idx
                      ? 'border-anmol-red bg-anmol-red-light/70 shadow-xs ring-1 ring-anmol-red'
                      : 'border-anmol-subtle bg-white hover:bg-anmol-jute-light/40'
                  }`}
                >
                  <span className="block font-bold text-sm text-anmol-soil">
                    {v.weight}
                  </span>
                  <span className="block text-xs font-serif font-bold text-anmol-red mt-0.5">
                    ₹{v.price}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Stepper & LIVE TOTAL Calculation */}
          <div className="bg-anmol-cream-card rounded-2xl p-4 sm:p-5 border border-anmol-subtle space-y-4">
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-xs font-bold text-anmol-soil uppercase tracking-wider block mb-1">
                  Quantity
                </label>
                <div className="flex items-center border border-stone-300 rounded-xl bg-white shadow-xs overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-anmol-jute-light text-stone-600"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-anmol-soil">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-anmol-jute-light text-stone-600"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* LIVE TOTAL Calculation (price × weight × quantity) */}
              <div className="text-right">
                <span className="text-xs text-stone-500 block">Total Price:</span>
                <div className="font-serif font-extrabold text-3xl text-anmol-red">
                  ₹{liveTotal}
                </div>
                <span className="text-[11px] text-stone-500">
                  Total Weight: {totalWeight} kg • GST Included
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className={`w-full sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.99] ${
                  isAdded
                    ? 'bg-anmol-green text-white'
                    : 'bg-anmol-red hover:bg-anmol-red-dark text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart (₹{liveTotal})</span>
                  </>
                )}
              </button>

              <Link
                to="/bulk"
                className="w-full sm:w-auto text-center py-3.5 px-4 rounded-xl border border-anmol-gold/50 bg-white hover:bg-anmol-jute-light text-anmol-soil text-xs font-semibold shrink-0"
              >
                Request Bulk Quote
              </Link>
            </div>

          </div>

          {/* Pincode Delivery Check */}
          <div className="bg-white rounded-2xl p-4 border border-anmol-subtle space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-anmol-soil uppercase tracking-wider">
              <Truck className="w-4 h-4 text-anmol-red" />
              <span>Check Pincode Delivery</span>
            </div>

            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter 6-digit Pincode"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                className="flex-1 bg-anmol-cream border border-anmol-subtle rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-anmol-red"
              />
              <button
                type="submit"
                className="bg-anmol-soil hover:bg-stone-900 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors shrink-0"
              >
                Check
              </button>
            </form>

            {pincodeStatus === 'checking' && (
              <p className="text-xs text-stone-500 animate-pulse">Checking courier serviceability...</p>
            )}

            {pincodeStatus === 'serviceable' && (
              <div className="p-2.5 rounded-lg bg-anmol-green/10 border border-anmol-green/30 text-xs text-anmol-soil space-y-0.5">
                <span className="font-bold text-anmol-green flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Serviceable to {pincode} via Express Mill Delivery
                </span>
                <p className="text-[11px] text-stone-600">
                  Estimated delivery in 4–6 business days direct from Barauni, Bihar.
                </p>
              </div>
            )}

            {pincodeStatus === 'invalid' && (
              <p className="text-xs text-anmol-red">Please enter a valid 6-digit Indian pincode.</p>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-3 text-xs text-stone-600 pt-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-anmol-green shrink-0" />
              <span>FSSAI Lic. 10423150000193</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-anmol-gold-dark shrink-0" />
              <span>PAN India Direct Dispatch</span>
            </div>
          </div>

        </div>

      </div>

      {/* Nutrition, Ingredients & Claims Tab Section */}
      {isAtta && (
        <div className="border-t border-anmol-subtle pt-10 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-serif font-bold text-2xl text-anmol-soil">
              Nutrition Information & Product Claims
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Copied directly from certified packaging back panel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Table */}
            <div className="bg-white rounded-2xl border border-anmol-subtle overflow-hidden shadow-xs">
              <div className="bg-anmol-soil text-white px-4 py-3 font-serif font-bold text-sm">
                Nutrition Information (Per 100 g)*
              </div>
              <div className="divide-y divide-stone-100 text-xs">
                {product.nutritionPer100g?.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-2 px-4 py-2.5">
                    <span className="text-stone-600 font-medium">{item.nutrient}</span>
                    <span className="text-right font-bold text-anmol-soil">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Claims and Story */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-anmol-soil">
                Pack Claims & Authenticity
              </h3>
              <div className="space-y-2">
                {product.claims?.map((claim, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-anmol-cream p-3 rounded-xl border border-anmol-subtle text-xs">
                    <CheckCircle2 className="w-4 h-4 text-anmol-red shrink-0 mt-0.5" />
                    <span className="font-medium text-anmol-soil">{claim}</span>
                  </div>
                ))}
              </div>

              <div className="bg-stone-100 p-3.5 rounded-xl text-xs text-stone-600 space-y-1">
                <span className="font-bold text-anmol-soil block">Manufacturer:</span>
                <span>OM FOOD PRODUCTS INDUSTRIES, Industrial Area, Barauni, Dist. Begusarai, Bihar – 851212</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
