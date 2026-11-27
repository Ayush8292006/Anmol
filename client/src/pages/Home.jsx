import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Wheat, 
  ChevronRight, 
  Layers, 
  PackageCheck, 
  Building2,
  PhoneCall,
  Flame,
  ArrowUpRight
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

// Animation helper variants
const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [heroPackView, setHeroPackView] = useState('front') // front, lifestyle, table, back
  const [activeFaq, setActiveFaq] = useState(0)
  const [mobileViewMode, setMobileViewMode] = useState('horizontal') // 'horizontal' (row cards), 'carousel' (swipe shelf), 'grid' (2-cols)

  // Filter products
  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory)

  const attaProduct = PRODUCTS.find(p => p.id === 'atta')

  const faqs = [
    {
      q: 'Is Anmol Chakki Fresh Atta 100% pure whole wheat with zero maida?',
      a: 'Yes, absolutely. As printed on our certified packaging, Anmol Atta is 100% whole wheat with 0% maida. We retain the entire nutrient-dense wheat germ, endosperm, and outer natural bran.'
    },
    {
      q: 'Where is OM Foods manufacturing facility located?',
      a: 'Our modern automated milling plant is located at Industrial Area, Barauni, Dist. Begusarai, Bihar – 851212. All online retail and wholesale orders are packed and dispatched fresh directly from the mill.'
    },
    {
      q: 'Do you deliver PAN India?',
      a: 'Yes. We deliver retail orders across all serviceable pincodes in India via our courier partners (Shiprocket, Delhivery, etc.) with real-time tracking.'
    },
    {
      q: 'How are wholesale / bulk orders (25 kg & 50 kg bags) handled?',
      a: 'We supply 25 kg and 50 kg PP bags for flour, chokar, khalli, and husk for distributors, retailers, dairy farms, and commercial kitchens with mill-gate wholesale pricing.'
    },
    {
      q: 'What is the shelf life and storage recommendation?',
      a: 'Best before 3 months from the date of packing. Store in a clean, cool, and dry place in an airtight container away from moisture.'
    }
  ]

  const rotiTips = [
    {
      num: '01',
      title: 'Dough in normal water',
      desc: 'Knead the dough using clean room-temperature water. Do not use very hot water.'
    },
    {
      num: '02',
      title: 'Rest dough 15–20 minutes',
      desc: 'Keep the kneaded dough covered with a damp cloth or plate for 15 to 20 minutes before rolling to let natural gluten relax.'
    },
    {
      num: '03',
      title: 'Add a sprinkle of water before rolling',
      desc: 'Gently knead in a few drops of water right before rolling out the dough balls.'
    },
    {
      num: '04',
      title: 'Store rotis in an airtight container',
      desc: 'Place cooked hot rotis wrapped in a cotton cloth inside an insulated or airtight container to keep them soft for hours.'
    },
    {
      num: '05',
      title: 'Cover dough in refrigerator',
      desc: 'If saving dough for later, always store in an airtight container in the refrigerator to prevent drying out.'
    }
  ]

  return (
    <div className="space-y-16 sm:space-y-24 overflow-x-hidden">

      {/* 1. HERO SECTION (Fully Animated with Framer Motion) */}
      <section className="relative overflow-hidden pt-4 pb-12 sm:pt-8 sm:pb-20 border-b border-anmol-subtle bg-gradient-to-b from-anmol-cream via-anmol-cream-card to-anmol-cream">
        
        {/* Subtle decorative glowing orbs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-anmol-gold/15 blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-anmol-red/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-5 text-center lg:text-left"
            >
              
              {/* Badge */}
              <motion.div variants={fadeInUp} className="inline-flex items-center">
                <div className="inline-flex items-center gap-2 bg-anmol-red-light border border-anmol-red/25 px-3 sm:px-4 py-1.5 rounded-full shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-anmol-red animate-ping" />
                  <span className="text-[10px] sm:text-xs font-bold text-anmol-red uppercase tracking-wider whitespace-nowrap">
                    Rooted in Purity • Direct from Mill
                  </span>
                </div>
              </motion.div>

              {/* Main Headline */}
              <motion.h1 
                variants={fadeInUp}
                className="font-serif font-extrabold text-3xl sm:text-5xl lg:text-6xl text-anmol-soil tracking-tight leading-[1.15]"
              >
                Rooted in Purity.<br />
                <span className="text-anmol-red relative inline-block">
                  100% Chakki Fresh Atta.
                  <span className="absolute bottom-1 left-0 w-full h-1.5 bg-anmol-gold/30 -z-10 rounded-full" />
                </span>
              </motion.h1>

              {/* Subtext */}
              <motion.p 
                variants={fadeInUp}
                className="text-sm sm:text-lg text-anmol-soil-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
              >
                Slow-milled on traditional stone chakkis at our Barauni mill in Bihar. Zero maida, zero adulteration, rich in natural fiber. Soft rotis that stay tender hour after hour.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
              >
                <Link
                  to="/product/atta"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] group"
                >
                  <span>Shop Chakki Atta</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/bulk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-anmol-jute-light text-anmol-soil font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl border border-anmol-gold/40 shadow-xs hover:shadow transition-all"
                >
                  <Building2 className="w-4 h-4 text-anmol-gold-dark" />
                  <span>Wholesale & Bulk Orders</span>
                </Link>
              </motion.div>

              {/* Live Price Tag Highlight */}
              <motion.div 
                variants={fadeInUp}
                className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-stone-600"
              >
                <div className="flex items-center gap-2 bg-white/90 border border-anmol-gold/30 px-3 py-1.5 rounded-lg shadow-xs">
                  <span className="text-stone-500 font-medium">Retail Pack:</span>
                  <span className="font-bold text-anmol-red text-sm">₹38 / 1 kg</span>
                  <span className="text-stone-300">•</span>
                  <span className="font-bold text-anmol-soil text-sm">₹160 / 5 kg</span>
                </div>
                <div className="flex items-center gap-1.5 text-anmol-green font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-anmol-green" />
                  <span>Fresh Batch Ground Weekly</span>
                </div>
              </motion.div>

              {/* Trust Badges Bar */}
              <motion.div 
                variants={fadeInUp}
                className="pt-4 border-t border-anmol-subtle grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left"
              >
                <div className="flex items-center gap-2 bg-white/50 p-2 rounded-lg border border-anmol-subtle">
                  <Wheat className="w-4 h-4 text-anmol-gold shrink-0" />
                  <span className="text-[11px] sm:text-xs font-semibold text-anmol-soil">100% Whole Atta</span>
                </div>
                <div className="flex items-center gap-2 bg-white/50 p-2 rounded-lg border border-anmol-subtle">
                  <CheckCircle2 className="w-4 h-4 text-anmol-green shrink-0" />
                  <span className="text-[11px] sm:text-xs font-semibold text-anmol-soil">0% Added Maida</span>
                </div>
                <div className="flex items-center gap-2 bg-white/50 p-2 rounded-lg border border-anmol-subtle">
                  <ShieldCheck className="w-4 h-4 text-anmol-red shrink-0" />
                  <span className="text-[11px] sm:text-xs font-semibold text-anmol-soil">FSSAI Certified</span>
                </div>
                <div className="flex items-center gap-2 bg-white/50 p-2 rounded-lg border border-anmol-subtle">
                  <Truck className="w-4 h-4 text-anmol-soil shrink-0" />
                  <span className="text-[11px] sm:text-xs font-semibold text-anmol-soil">PAN India Direct</span>
                </div>
              </motion.div>

            </motion.div>

            {/* Right Interactive Pack Showcase Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl p-5 sm:p-7 border border-anmol-subtle shadow-warm">
                
                {/* Floating Hotspot Badges */}
                <motion.div 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute top-4 left-4 z-20 bg-anmol-red text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-anmol-gold" />
                  <span>0% Maida · 100% Atta</span>
                </motion.div>

                <div className="absolute top-4 right-4 z-20 bg-stone-100 text-stone-700 text-[10px] font-mono font-medium px-2 py-0.5 rounded border border-stone-200">
                  FSSAI: 10423150000193
                </div>

                {/* Packaging Image Display with Smooth Crossfade */}
                <div className="relative aspect-[3/4] w-full flex items-center justify-center p-2 mt-4 sm:mt-0">
                  <AnimatePresence mode="wait">
                    {heroPackView === 'front' && (
                      <motion.img
                        key="front"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        src="/assets/pack-front-clean.png"
                        alt="Anmol Chakki Fresh Atta 1kg Pack Front"
                        className="max-h-full w-auto object-contain drop-shadow-xl"
                      />
                    )}
                    {heroPackView === 'lifestyle' && (
                      <motion.img
                        key="lifestyle"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        src="/assets/pack-lifestyle.jpg"
                        alt="Anmol Atta on table with fresh rotis"
                        className="max-h-full w-auto object-cover rounded-2xl shadow-md"
                      />
                    )}
                    {heroPackView === 'table' && (
                      <motion.img
                        key="table"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        src="/assets/pack-on-table.jpg"
                        alt="Anmol Atta real pack on yellow table"
                        className="max-h-full w-auto object-cover rounded-2xl shadow-md"
                      />
                    )}
                    {heroPackView === 'back' && (
                      <motion.img
                        key="back"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        src="/assets/pack-back-1.jpg"
                        alt="Anmol Atta packaging back panel nutrition"
                        className="max-h-full w-auto object-contain rounded-2xl shadow-md"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Pack View Angle Switcher */}
                <div className="mt-4 pt-3 border-t border-anmol-subtle flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] font-medium text-stone-500">Real Pack Views:</span>
                  <div className="grid grid-cols-4 sm:flex gap-1 w-full sm:w-auto">
                    {[
                      { key: 'front', label: 'Pack Front' },
                      { key: 'lifestyle', label: 'Kitchen' },
                      { key: 'table', label: 'Real Pack' },
                      { key: 'back', label: 'Back Label' },
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setHeroPackView(tab.key)}
                        className={`px-2 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-semibold transition-all text-center ${
                          heroPackView === tab.key
                            ? 'bg-anmol-soil text-white shadow-xs'
                            : 'bg-anmol-jute-light text-anmol-soil hover:bg-anmol-jute'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-[10px] text-center text-stone-400">
                  Interactive 3D pouch viewer launching in Phase 2
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* 2. THE OM-FOOD PROMISE SECTION (Scroll Animated) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-anmol-soil text-stone-100 rounded-3xl overflow-hidden shadow-xl border border-anmol-gold/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Real Framed Photo */}
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10">
              <div className="relative rounded-2xl overflow-hidden border-2 border-anmol-gold/40 shadow-2xl bg-stone-900 group">
                <img
                  src="/assets/pack-on-table.jpg"
                  alt="Real Anmol Atta Pack photograph"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-xs text-white">
                    <span className="font-semibold text-anmol-gold block">Unretouched Packaging Photo</span>
                    <p className="text-[11px] text-stone-300">Anmol Chakki Fresh Atta — Real Product as Dispatched</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Promise Words */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:pr-12 space-y-5">
              <div className="inline-flex items-center gap-2 text-anmol-gold text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-anmol-gold" />
                <span>The OM-Food Promise</span>
              </div>

              {/* Exact Quote from old prototype video */}
              <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl text-white font-medium leading-relaxed italic border-l-4 border-anmol-gold pl-5 py-1">
                &ldquo;From careful hands that know the language of soil, to grains chosen with patience and care. Nothing rushed, nothing compromised — only purity, preserved.&rdquo;
              </blockquote>

              <div className="space-y-2 text-stone-300 text-xs sm:text-sm leading-relaxed">
                <p>
                  OM FOOD PRODUCTS INDUSTRIES was founded on a simple conviction: when grains are ground without excessive industrial friction and heat, they retain their wholesome natural sweetness and gut-friendly fiber.
                </p>
                <p className="text-[11px] sm:text-xs text-stone-400">
                  Manufactured with pride at Industrial Area, Barauni, Dist. Begusarai, Bihar.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-3 gap-3 text-center sm:text-left text-xs text-anmol-jute-light font-medium border-t border-stone-800">
                <div>
                  <span className="block text-xl sm:text-2xl font-serif font-bold text-anmol-gold">100%</span>
                  <span className="text-[11px]">Whole Wheat</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-serif font-bold text-anmol-gold">0%</span>
                  <span className="text-[11px]">Added Maida</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-serif font-bold text-anmol-gold">3 Months</span>
                  <span className="text-[11px]">Shelf Life</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.section>


      {/* 3. PRODUCT PICKER (Scroll Animated with Category Filter) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-anmol-subtle pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
              Our Complete Mill Range
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-anmol-soil">
              Select Your Preferred Grain & Product
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              From our flagship Chakki Atta to wholesome sattu and nutritious animal feed by-products. Pick pack size or request wholesale supply.
            </p>
          </div>

          {/* Group Filter Chips & Mobile View Mode Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full sm:w-auto">
            {/* Category Filter Chips */}
            <div className="grid grid-cols-3 sm:flex items-center gap-1 sm:gap-1.5 bg-anmol-cream border border-anmol-subtle p-1 sm:p-1.5 rounded-xl">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-center whitespace-nowrap transition-all ${
                  activeCategory === 'all'
                    ? 'bg-anmol-soil text-white shadow-xs'
                    : 'text-stone-600 hover:text-anmol-soil'
                }`}
              >
                All (9)
              </button>
              <button
                onClick={() => setActiveCategory('human-food')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-center whitespace-nowrap transition-all ${
                  activeCategory === 'human-food'
                    ? 'bg-anmol-red text-white shadow-xs'
                    : 'text-stone-600 hover:text-anmol-red'
                }`}
              >
                Human Food (5)
              </button>
              <button
                onClick={() => setActiveCategory('feed')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-center whitespace-nowrap transition-all ${
                  activeCategory === 'feed'
                    ? 'bg-anmol-soil text-white shadow-xs'
                    : 'text-stone-600 hover:text-anmol-soil'
                }`}
              >
                Feed & Bran (4)
              </button>
            </div>

            {/* Mobile View Mode Switcher (Horizontal Row, Carousel Swipe, 2-Col Grid) */}
            <div className="flex items-center justify-between sm:justify-end gap-1.5 bg-white border border-anmol-subtle p-1 rounded-xl text-xs">
              <span className="text-[10px] font-semibold text-stone-500 pl-1.5 sm:hidden">
                View:
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setMobileViewMode('horizontal')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${
                    mobileViewMode === 'horizontal'
                      ? 'bg-anmol-red text-white shadow-xs'
                      : 'text-stone-600 hover:bg-anmol-cream'
                  }`}
                  title="Horizontal Row Cards (Image on left, details on right)"
                >
                  <span>☰ Horizontal</span>
                </button>

                <button
                  onClick={() => setMobileViewMode('carousel')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${
                    mobileViewMode === 'carousel'
                      ? 'bg-anmol-red text-white shadow-xs'
                      : 'text-stone-600 hover:bg-anmol-cream'
                  }`}
                  title="Horizontal Swipe Carousel"
                >
                  <span>↔ Swipe</span>
                </button>

                <button
                  onClick={() => setMobileViewMode('grid')}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${
                    mobileViewMode === 'grid'
                      ? 'bg-anmol-red text-white shadow-xs'
                      : 'text-stone-600 hover:bg-anmol-cream'
                  }`}
                  title="2-Column Grid"
                >
                  <span>▦ 2-Col</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Products Display Based on Selected Layout */}
        {mobileViewMode === 'carousel' ? (
          /* 1. HORIZONTAL SWIPE CAROUSEL */
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs text-stone-500 px-1">
              <span>👉 Swipe horizontally to view all products:</span>
              <span className="font-bold text-anmol-red">{filteredProducts.length} items</span>
            </div>

            <div className="flex overflow-x-auto gap-3.5 snap-x pb-4 pt-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout="carousel"
                />
              ))}
            </div>
          </div>
        ) : mobileViewMode === 'horizontal' ? (
          /* 2. HORIZONTAL ROW CARDS (Clean Mobile App Style) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                layout="horizontal"
              />
            ))}
          </div>
        ) : (
          /* 3. 2-COLUMN GRID (Never 1-Column) */
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                layout="grid"
              />
            ))}
          </div>
        )}

        {/* Note on Prices */}
        <div className="bg-anmol-cream-card border border-anmol-subtle rounded-xl p-4 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-anmol-gold shrink-0" />
            <span>
              All product prices are inclusive of GST. Flour base placeholder ₹32/kg, Chokar ₹20/kg. Fully editable in admin panel.
            </span>
          </div>
          <Link to="/shop" className="text-anmol-red font-semibold hover:underline shrink-0">
            View full catalog & filters →
          </Link>
        </div>
      </motion.section>


      {/* 4. KNOW YOUR ANMOL ATTA (Scroll Animated) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-white rounded-3xl p-5 sm:p-10 lg:p-12 border border-anmol-subtle shadow-warm space-y-8 sm:space-y-10">
          
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
              Nutritional Transparency
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-anmol-soil mt-1">
              Know Your Anmol Atta — Read the Back Label
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Every single claim printed on our pack verified and copied verbatim. No hidden ingredients, no bleaching agents.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Real Back Panel Photo */}
            <div className="lg:col-span-5 space-y-3">
              <div className="border border-stone-200 rounded-2xl overflow-hidden bg-anmol-cream p-2 shadow-xs">
                <img
                  src="/assets/pack-back-1.jpg"
                  alt="Anmol Atta Back Panel Nutrition and FSSAI"
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-stone-500 px-1">
                <span>Real packaging photo of back panel</span>
                <span className="font-mono text-stone-700">Batch 13 OCT 2026</span>
              </div>
            </div>

            {/* Nutrition Table & Pack Claims */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Claims Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {attaProduct?.claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-2.5 sm:p-3 rounded-xl bg-anmol-cream border border-anmol-subtle"
                  >
                    <CheckCircle2 className="w-4 h-4 text-anmol-red shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-anmol-soil">{claim}</span>
                  </div>
                ))}
              </div>

              {/* Exact Nutrition Information Table */}
              <div className="border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="bg-anmol-soil text-white px-4 py-3 flex items-center justify-between">
                  <span className="font-serif font-bold text-sm">
                    Nutrition Information (Per 100 Grams)*
                  </span>
                  <span className="text-[11px] text-anmol-gold font-medium">
                    *Approximate Values
                  </span>
                </div>

                <div className="divide-y divide-stone-100 bg-white text-xs">
                  {attaProduct?.nutritionPer100g.map((row, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-2 px-4 py-2 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/60'
                      }`}
                    >
                      <span className="font-medium text-stone-700">{row.nutrient}</span>
                      <span className="text-right font-bold text-anmol-soil">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-stone-50 px-4 py-2 text-[11px] text-stone-500 border-t border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
                  <span><strong>Ingredients:</strong> 100% Whole Wheat</span>
                  <span><strong>Shelf Life:</strong> Best before 3 months from packing</span>
                </div>
              </div>

              {/* Lean Technology Note */}
              <div className="p-3 rounded-xl bg-anmol-gold-light/60 border border-anmol-gold/30 text-xs text-stone-700 space-y-1">
                <span className="font-bold text-anmol-soil block">
                  Packaging Statement: "A quality product of Lean Technology of Japan"
                </span>
                <p className="text-[11px] text-stone-500 italic">
                  [OWNER TO CONFIRM CLAIM: Referenced directly from certified die-line master artwork]
                </p>
              </div>

            </div>

          </div>
        </div>
      </motion.section>


      {/* 5. FROM FARM TO PACK (Staggered Scroll Animation) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
            Uncompromising Standards
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-anmol-soil">
            From Gangetic Wheat Fields to Your Kitchen
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            A 4-step precision process that respects the natural grain structure and protects essential vitamins.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div className="bg-white rounded-2xl p-5 border border-anmol-subtle shadow-xs hover:shadow-warm transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-anmol-gold/20 flex items-center justify-center text-anmol-soil">
              <Wheat className="w-5 h-5 text-anmol-gold-dark" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-anmol-red uppercase tracking-wider">Step 01</span>
              <h3 className="font-serif font-bold text-base text-anmol-soil">Grain Sourcing</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Hand-picked plump golden wheat grains sourced from fertile Gangetic belt soils, tested for moisture and gluten strength.
              </p>
            </div>
            <div className="text-[10px] text-stone-400 font-mono">
              [Slot: /assets/story/farm-wheat.jpg]
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-anmol-subtle shadow-xs hover:shadow-warm transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-anmol-red/10 flex items-center justify-center text-anmol-red">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-anmol-red uppercase tracking-wider">Step 02</span>
              <h3 className="font-serif font-bold text-base text-anmol-soil">3-Stage Cleaning</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Heavy-duty destoning, pneumatic aspiration, and magnetic sorting to eliminate every speck of dust, chaff, and grit.
              </p>
            </div>
            <div className="text-[10px] text-stone-400 font-mono">
              [Slot: /assets/story/cleaning.jpg]
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-anmol-subtle shadow-xs hover:shadow-warm transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-anmol-jute flex items-center justify-center text-anmol-soil">
              <Layers className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-anmol-red uppercase tracking-wider">Step 03</span>
              <h3 className="font-serif font-bold text-base text-anmol-soil">Stone Chakki Milling</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Slow traditional stone rotation generates minimal friction heat, retaining natural wheat germ oil, aroma, and delicate enzymes.
              </p>
            </div>
            <div className="text-[10px] text-stone-400 font-mono">
              [Slot: /assets/story/chakki-stone.jpg]
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-anmol-subtle shadow-xs hover:shadow-warm transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-anmol-green/10 flex items-center justify-center text-anmol-green">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-anmol-red uppercase tracking-wider">Step 04</span>
              <h3 className="font-serif font-bold text-base text-anmol-soil">Moisture-Lock Pack</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Untouched by human hands. Packed into premium food-grade laminated BOPP pouches to lock in natural mill freshness.
              </p>
            </div>
            <div className="text-[10px] text-stone-400 font-mono">
              [Slot: /assets/story/hygienic-packing.jpg]
            </div>
          </div>

        </div>
      </motion.section>


      {/* 6. TIPS FOR SOFTER ROTIS */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-anmol-jute-light/60 rounded-3xl p-5 sm:p-10 border border-anmol-subtle">
          <div className="max-w-2xl mb-6 sm:mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
              From Our Mill Master's Kitchen
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-anmol-soil mt-1">
              Some Tips for Softer Roties
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Follow these simple traditional preparation steps printed on the back of our 5 kg pouch to ensure rotis that stay soft hour after hour.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {rotiTips.map((tip) => (
              <div
                key={tip.num}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-anmol-subtle shadow-xs hover:shadow transition-shadow space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-extrabold text-2xl text-anmol-gold">
                    {tip.num}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-anmol-red" />
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base text-anmol-soil">
                  {tip.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            ))}

            {/* Kitchen Card CTA */}
            <div className="bg-anmol-red text-white rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-anmol-gold">
                  Direct Mill Quality
                </span>
                <h3 className="font-serif font-bold text-base sm:text-lg">
                  Order a 5 kg Fresh Pack Today
                </h3>
                <p className="text-xs text-stone-200">
                  Shipped direct to your home with free delivery options.
                </p>
              </div>
              <Link
                to="/product/atta"
                className="mt-3 inline-flex items-center justify-center gap-1.5 bg-white text-anmol-red font-bold text-xs py-2.5 px-4 rounded-xl hover:bg-stone-100 transition-colors"
              >
                <span>Add 5 kg Pack (₹160)</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>


      {/* 7. BULK / DEALER / DISTRIBUTOR SECTION */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-gradient-to-r from-anmol-soil to-stone-900 text-white rounded-3xl p-5 sm:p-10 lg:p-12 border border-anmol-gold/40 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Real Bulk Bag Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden border-2 border-anmol-gold/50 shadow-2xl bg-white p-2">
                <img
                  src="/assets/pack-bulk-bag.jpg"
                  alt="OM Foods 25kg 50kg PP Bag"
                  className="max-h-60 sm:max-h-72 w-auto object-contain mx-auto"
                />
                <div className="text-center pt-2 pb-1">
                  <span className="text-[10px] sm:text-[11px] font-bold text-anmol-soil uppercase">
                    Commercial 25 kg / 50 kg Woven Bags
                  </span>
                </div>
              </div>
            </div>

            {/* Text & Enquiry */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 bg-anmol-gold/20 text-anmol-gold text-xs font-bold px-3 py-1 rounded-full border border-anmol-gold/40">
                <Building2 className="w-4 h-4" />
                <span>Wholesale & Industrial Supply</span>
              </div>

              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-white">
                B2B Bulk Flour & Feed Supply PAN India
              </h2>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                We supply whole wheat chakki atta, fine maida, chokar bran, and cattle khalli in 25 kg and 50 kg PP bags to retail grocery chains, bakeries, hostels, dairy cooperatives, and feed merchants across India.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-stone-300 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-anmol-gold shrink-0" />
                  <span>GST Invoice with Input Tax Credit</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-anmol-gold shrink-0" />
                  <span>Mill-Gate Direct Rates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-anmol-gold shrink-0" />
                  <span>Full Truckload & Slabs</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Link
                  to="/bulk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all shadow-md"
                >
                  <span>Submit Dealer / Bulk Enquiry</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:9241286814"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-white/20 transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-anmol-gold" />
                  <span>Call Care: 9241286814</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </motion.section>


      {/* 8. FAQ (Animated Accordion with AnimatePresence) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8"
      >
        
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
            Common Inquiries
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-anmol-soil">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-anmol-subtle overflow-hidden shadow-xs transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-anmol-soil hover:text-anmol-red transition-colors"
              >
                <span>{faq.q}</span>
                <span className={`text-base font-bold transition-transform duration-300 ${activeFaq === idx ? 'rotate-45 text-anmol-red' : ''}`}>
                  +
                </span>
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Final CTA Banner */}
        <div className="pt-6 text-center space-y-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-anmol-cream border-2 border-dashed border-anmol-gold/50 space-y-3">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-anmol-soil">
              Taste the Authentic Stone-Ground Difference
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
              Freshly ground weekly. Packed at Barauni, Begusarai. Delivered straight to your doorstep across India.
            </p>
            <div className="pt-2">
              <Link
                to="/product/atta"
                className="inline-flex items-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-full shadow-md transition-all active:scale-95"
              >
                <span>Order Chakki Atta Online</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </motion.section>

    </div>
  )
}
