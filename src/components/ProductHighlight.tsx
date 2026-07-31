import React from 'react';
import { ExternalLink, PackageCheck, Shield, Sparkles, Check, Zap, Layers, Calendar, Ruler } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';
import productBoxImg from '../assets/images/miracle_gro_product_box_1785512054811.jpg';

interface ProductHighlightProps {
  onNotify: (loc: string) => void;
}

export const ProductHighlight: React.FC<ProductHighlightProps> = ({ onNotify }) => {
  return (
    <section id="product-highlight" className="py-12 md:py-16 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background Accent Lines */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-3.5 py-1.5 rounded-full border border-emerald-800">
            Factual Specifications & NPK Formula
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
            Miracle-Gro Water Soluble All Purpose Plant Food
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Detailed breakdown of nutrient ratios, container dimensions, and official product specifications.
          </p>
        </div>

        {/* NPK Visual Formula Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          
          {/* Nitrogen (N) */}
          <div className="bg-slate-800/90 p-6 rounded-2xl border border-emerald-800/60 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-emerald-400">24</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-800">
                  Nitrogen (N)
                </span>
              </div>
              <h3 className="font-bold text-lg text-white mb-1">Leaf & Stem Growth</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                High nitrogen ratio feeds foliage and supports lush, deep green vegetative growth across flowers, crops, and houseplants.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-[11px] text-emerald-400 font-medium">
              Foliage Development
            </div>
          </div>

          {/* Phosphorus (P) */}
          <div className="bg-slate-800/90 p-6 rounded-2xl border border-emerald-800/60 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-amber-400">8</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-amber-950 text-amber-300 px-2.5 py-1 rounded-md border border-amber-800">
                  Phosphorus (P)
                </span>
              </div>
              <h3 className="font-bold text-lg text-white mb-1">Root Development</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Stimulates early root zone expansion, establishing strong foundation systems for potted and outdoor plants.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-[11px] text-amber-400 font-medium">
              Root Strength
            </div>
          </div>

          {/* Potassium (K) */}
          <div className="bg-slate-800/90 p-6 rounded-2xl border border-emerald-800/60 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-teal-400">16</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-teal-950 text-teal-300 px-2.5 py-1 rounded-md border border-teal-800">
                  Potassium (K)
                </span>
              </div>
              <h3 className="font-bold text-lg text-white mb-1">Overall Plant Health</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Enhances overall plant vigor, drought resistance, and bloom stamina across all seasonal weather conditions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-[11px] text-teal-400 font-medium">
              Vigor & Stamina
            </div>
          </div>

        </div>

        {/* Detailed Product Card */}
        <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Image & Pack Tag */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-xs sm:max-w-sm bg-white p-3 rounded-2xl shadow-lg border border-emerald-200">
                <span className="absolute -top-3 left-4 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <PackageCheck className="w-3.5 h-3.5" />
                  6 Containers × 1.5 lbs. Each
                </span>
                <img
                  src={productBoxImg}
                  alt="Miracle-Gro Water Soluble All Purpose Plant Food Box"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover rounded-xl mt-2"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 space-y-5">
              
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                  Brand & Specifications
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight">
                  Miracle-Gro Water Soluble All Purpose Plant Food
                </h3>
                <p className="text-emerald-300 font-semibold text-sm mt-1">
                  Pack Size: 6 containers × 1.5 lbs. each (3 lbs. total)
                </p>
              </div>

              {/* Factual Specs Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                  <span className="text-slate-400 block text-[11px]">Brand</span>
                  <span className="text-white font-bold">Miracle-Gro</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                  <span className="text-slate-400 block text-[11px]">Formulation</span>
                  <span className="text-white font-bold">Water-soluble powder</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                  <span className="text-slate-400 block text-[11px]">Dimensions</span>
                  <span className="text-white font-bold">3.75" × 3.75" × 5.5"</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                  <span className="text-slate-400 block text-[11px]">Safety</span>
                  <span className="text-emerald-400 font-bold">Won't burn as directed</span>
                </div>
              </div>

              {/* Factual Features Checklist */}
              <div className="space-y-2 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Starts working instantly upon application to roots & foliage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Universal formula for roses, flowers, vegetables, houseplants, trees & shrubs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Trusted brand heritage for over 40+ years in garden care</span>
                </div>
              </div>

              {/* Large Amazon CTA */}
              <div className="pt-2">
                <AmazonCtaButton
                  id="product-highlight-amazon-cta"
                  onClick={() => handleAmazonRedirect('Product Highlight Section CTA', onNotify)}
                  text="See Price & Details on Amazon"
                />
                <p className="text-xs text-slate-400 mt-2 text-center sm:text-left">
                  Check current pricing, delivery options, and customer reviews on Amazon.
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
