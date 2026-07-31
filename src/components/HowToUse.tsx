import React from 'react';
import { GlassWater, Sprout, Calendar, ShieldCheck, Check, ShowerHead } from 'lucide-react';

export const HowToUse: React.FC = () => {
  return (
    <section id="how-to-use" className="py-12 md:py-16 bg-white border-b border-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200">
            Official Dosage & Application Guide
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3">
            How to Use Miracle-Gro Water Soluble Plant Food
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Exact dosage proportions for outdoor garden beds, indoor houseplants, and garden feeder tools.
          </p>
        </div>

        {/* 2 Main Dosage Method Cards: Outdoor vs Indoor */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Outdoor Dosage Card */}
          <div className="bg-emerald-950 text-white p-6 sm:p-8 rounded-3xl border border-emerald-800 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/20 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider bg-emerald-800 text-emerald-200 px-3 py-1 rounded-full border border-emerald-700">
                  Outdoor Garden Beds & Planters
                </span>
                <Sprout className="w-6 h-6 text-emerald-400" />
              </div>

              <h3 className="font-display font-extrabold text-2xl text-white mb-2">
                Outdoor Application Dosage
              </h3>

              <div className="bg-emerald-900/80 p-4 rounded-2xl border border-emerald-700 mb-4">
                <span className="text-xs text-emerald-300 uppercase tracking-wide block font-semibold mb-1">
                  Dosage Ratio
                </span>
                <span className="text-2xl font-black text-white block">
                  1 Tablespoon <span className="text-emerald-300 font-medium text-lg">/ gallon of water</span>
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-100">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Schedule:</strong> Apply every 7 to 14 days during active growth</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Coverage:</strong> Feeds approximately 600 sq. ft. of garden area</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Target Plants:</strong> Roses, perennial flowers, tomatoes, vegetables, trees & shrubs</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-800/80 text-xs text-emerald-300 font-medium flex items-center gap-2">
              <ShowerHead className="w-4 h-4 text-emerald-400" />
              <span>Compatible with Miracle-Gro Garden Feeder attachment</span>
            </div>
          </div>

          {/* Indoor Dosage Card */}
          <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-700 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-600/20 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider bg-slate-800 text-teal-300 px-3 py-1 rounded-full border border-slate-700">
                  Indoor Houseplants
                </span>
                <GlassWater className="w-6 h-6 text-teal-400" />
              </div>

              <h3 className="font-display font-extrabold text-2xl text-white mb-2">
                Indoor Potted Dosage
              </h3>

              <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 mb-4">
                <span className="text-xs text-teal-300 uppercase tracking-wide block font-semibold mb-1">
                  Dosage Ratio
                </span>
                <span className="text-2xl font-black text-white block">
                  1/2 Teaspoon <span className="text-teal-300 font-medium text-lg">/ gallon of water</span>
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-400 shrink-0" />
                  <span><strong>Schedule:</strong> Apply every 2 weeks to potted houseplants</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-400 shrink-0" />
                  <span><strong>Application:</strong> Soak pot soil base directly during routine watering</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-400 shrink-0" />
                  <span><strong>Target Plants:</strong> Monstera, pothos, ficus, ferns & indoor foliage</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-400" />
              <span>Bi-weekly application schedule for potted greens</span>
            </div>
          </div>

        </div>

        {/* Safety & Non-Burn Guarantee Box */}
        <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl flex items-start gap-3.5 text-xs sm:text-sm text-emerald-950 shadow-xs">
          <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-emerald-900 block text-sm mb-1">
              Safety Guarantee: Will Not Burn Plants
            </span>
            <span className="text-slate-700 leading-relaxed">
              When used as directed according to the dilution guidelines above, Miracle-Gro Water Soluble All Purpose Plant Food is formulated to be completely plant-friendly and will not burn root systems or leaf tissues.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
