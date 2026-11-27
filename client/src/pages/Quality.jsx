import React from 'react'
import { ShieldCheck, CheckCircle2, Award, Layers, Sparkles, AlertCircle } from 'lucide-react'

export default function Quality() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-anmol-red">
          Certified Quality & Process
        </span>
        <h1 className="font-serif font-extrabold text-4xl sm:text-5xl text-anmol-soil">
          Traditional Stone Grinding, Modern Hygiene
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          How OM FOOD PRODUCTS INDUSTRIES preserves essential nutrients, dietary fiber, and natural aroma at every stage.
        </p>
      </div>

      {/* FSSAI Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-anmol-subtle shadow-warm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-anmol-green/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-9 h-9 text-anmol-green" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
              Food Safety and Standards Authority of India
            </span>
            <h2 className="font-serif font-bold text-xl text-anmol-soil">
              FSSAI License No. 10423150000193
            </h2>
            <p className="text-xs text-stone-500">
              Valid for manufacturing and packaging whole wheat flour, grains, and agro products.
            </p>
          </div>
        </div>

        <div className="bg-stone-50 border border-stone-200 px-5 py-3 rounded-2xl text-xs space-y-1 shrink-0 text-center md:text-left">
          <span className="font-bold text-anmol-soil block">Barauni Plant Audited</span>
          <span className="text-stone-500">Begusarai District, Bihar – 851212</span>
        </div>
      </div>

      {/* The 4 Principles of Anmol Chakki Atta */}
      <div className="space-y-6">
        <h3 className="font-serif font-bold text-2xl text-anmol-soil">
          The 4 Pillars of Pure Chakki Grinding
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-anmol-red font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-anmol-red" />
              <span>1. Zero Maida (100% Whole Wheat)</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Industrial roller flours separate out the golden wheat germ and fibrous bran to sell separately. At Anmol, we grind the entire whole grain together, retaining all 73g carbohydrates and 12.5g protein per 100g.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-anmol-gold-dark font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-anmol-gold-dark" />
              <span>2. Low-Friction Stone Chakki Milling</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              High speed steel rollers burn delicate wheat vitamins. Our natural abrasive stone chakkis spin slowly, generating gentle warmth that seals the natural sweet wheat fragrance instead of destroying it.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-anmol-green font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-anmol-green" />
              <span>3. Triple-Stage Destoning & Cleaning</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Raw grain passes through vibrating sieves, magnetic separators, and air aspirators to remove soil, chaff, weed seeds, and stone particles before a single grain touches the grinding stone.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-anmol-subtle shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-anmol-soil font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-anmol-soil" />
              <span>4. Laminated BOPP Moisture-Proof Packaging</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Atta is sensitive to humidity. Our custom multi-layer BOPP pouches with heat-sealed crimped edges lock out atmospheric dampness and insects, ensuring 3 months of mill-fresh shelf life.
            </p>
          </div>
        </div>
      </div>

      {/* Packaging artwork reference note */}
      <div className="bg-anmol-gold-light/60 border border-anmol-gold/40 rounded-2xl p-5 text-xs text-stone-700 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-anmol-gold-dark shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-anmol-soil font-bold block">
            Packaging Artwork & Lean Technology Verification:
          </strong>
          <p>
            The Anmol Atta packaging bears the statement <em>"A quality product of Lean Technology of Japan"</em>. All processes follow Japanese 5S and continuous refinement principles at the Barauni facility. [Note: Flagged for owner confirmation in code].
          </p>
        </div>
      </div>

    </div>
  )
}
