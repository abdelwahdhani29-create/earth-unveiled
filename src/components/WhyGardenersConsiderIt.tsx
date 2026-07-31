import React from 'react';
import { Sparkles, HelpCircle, CheckCircle } from 'lucide-react';

export const WhyGardenersConsiderIt: React.FC = () => {
  return (
    <section id="why-consider" className="py-12 md:py-16 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Practical Convenience
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mt-3 text-white leading-tight">
            Why Gardeners Consider an All-Purpose Water-Soluble Feed
          </h2>
          <p className="text-emerald-100/80 text-sm sm:text-base mt-3 leading-relaxed">
            Maintaining a variety of plants doesn't always require an entire shelf of specialized fertilizers. Here is why an all-purpose option is often chosen for everyday garden care.
          </p>
        </div>

        {/* 3 Column Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Reason 1 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xs hover:border-emerald-500/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              01
            </div>
            <h3 className="font-display font-semibold text-lg text-emerald-300 mb-2">
              One Product for Varied Plants
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Instead of buying separate formulas for houseplants, patio flowers, and garden crops, an all-purpose feed provides a balanced nutrient base suitable across multiple species.
            </p>
          </div>

          {/* Reason 2 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xs hover:border-emerald-500/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              02
            </div>
            <h3 className="font-display font-semibold text-lg text-emerald-300 mb-2">
              Simple Water-Soluble Mixing
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Water-soluble granules dissolve smoothly into water, allowing you to feed both root systems and plant foliage simultaneously during regular watering sessions.
            </p>
          </div>

          {/* Reason 3 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xs hover:border-emerald-500/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              03
            </div>
            <h3 className="font-display font-semibold text-lg text-emerald-300 mb-2">
              Versatile Multi-Plant Management
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Ideal for gardeners balancing indoor monstera potted plants alongside outdoor rose bushes, raised vegetable beds, container annuals, and woody garden shrubs.
            </p>
          </div>

        </div>

        {/* Honest Note Box */}
        <div className="mt-8 bg-emerald-900/40 border border-emerald-700/60 p-4 sm:p-5 rounded-xl flex items-start gap-3 text-xs sm:text-sm text-emerald-100">
          <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block mb-0.5">Honest Usage Guidance</span>
            <span>
              Always refer to the official package instructions for exact dilution ratios and application intervals. Nutrient requirements may vary based on plant maturity, soil conditions, and growing season.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
