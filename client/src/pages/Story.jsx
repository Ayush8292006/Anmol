import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Wheat, MapPin, ShieldCheck, HeartHandshake, ChevronRight } from 'lucide-react'

export default function Story() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-anmol-red-light text-anmol-red text-xs font-bold px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Parent: OM FOOD PRODUCTS INDUSTRIES • Brand: Anmol</span>
        </div>
        <h1 className="font-serif font-extrabold text-4xl sm:text-5xl text-anmol-soil">
          Rooted in Purity. Born in Barauni.
        </h1>
        <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-sans">
          The story of OM Foods is a story of respecting the soil, the grain, and the daily nourishment of Indian families.
        </p>
      </div>

      {/* The OM-Food Promise Highlight */}
      <div className="bg-anmol-soil text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-anmol-gold/30 space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider text-anmol-gold block">
          Our Foundation
        </span>
        <blockquote className="font-serif text-2xl sm:text-3xl text-stone-100 font-medium leading-relaxed italic border-l-4 border-anmol-gold pl-6">
          &ldquo;From careful hands that know the language of soil, to grains chosen with patience and care. Nothing rushed, nothing compromised — only purity, preserved.&rdquo;
        </blockquote>
        <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
          At our milling unit in Industrial Area, Barauni, Begusarai, we reject the industrial shortcuts that strip whole grains of their natural wheat germ and roughage. We believe every roti served in your home should carry the authentic, sweet aroma of pure Gangetic wheat.
        </p>
      </div>

      {/* Heritage Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
            Parent to Child Brand
          </span>
          <h2 className="font-serif font-bold text-3xl text-anmol-soil">
            OM Foods & The Anmol Brand
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            <strong>OM FOOD PRODUCTS INDUSTRIES (OM Foods)</strong> is the manufacturing powerhouse behind <strong>Anmol</strong>. While OM Foods handles large-scale grain sourcing, mechanical destoning, and animal feed supply (Chokar, Khalli, Bhussi), Anmol represents our premium retail staple brand.
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            Our flagship product, <em>Anmol Chakki Fresh Atta</em>, was crafted to give families 100% whole wheat purity with 0% maida—so rotis stay soft hour after hour without any chemical dough conditioners.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-anmol-subtle shadow-warm bg-white p-3">
          <img
            src="/assets/pack-lifestyle.jpg"
            alt="Anmol Chakki Fresh Atta in traditional kitchen setting"
            className="w-full h-80 object-cover rounded-2xl"
          />
        </div>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2">
          <Wheat className="w-8 h-8 text-anmol-gold-dark" />
          <h3 className="font-serif font-bold text-lg text-anmol-soil">Gangetic Wheat Soil</h3>
          <p className="text-xs text-stone-600">
            Sourced from the golden plains where rich alluvial soil produces naturally sweet, protein-rich whole wheat grains.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2">
          <HeartHandshake className="w-8 h-8 text-anmol-red" />
          <h3 className="font-serif font-bold text-lg text-anmol-soil">Farmer Relationships</h3>
          <p className="text-xs text-stone-600">
            Fair pricing and direct farmer partnerships in Bihar, eliminating exploitative middlemen and ensuring pure harvest batches.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2">
          <ShieldCheck className="w-8 h-8 text-anmol-green" />
          <h3 className="font-serif font-bold text-lg text-anmol-soil">FSSAI Certified Safety</h3>
          <p className="text-xs text-stone-600">
            FSSAI License 10423150000193. State-of-the-art cleanliness, automated packing, and untouched-by-hands processing.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-anmol-red hover:bg-anmol-red-dark text-white font-bold px-8 py-3.5 rounded-full shadow-md transition-all"
        >
          <span>Explore Our Products</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  )
}
