import React from 'react';
import { Layers, SunMedium, Flower2, Trees, Droplets, Check, Zap, Award, Sparkles } from 'lucide-react';

export const QuickBenefits: React.FC = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Instant-Action Formula',
      desc: 'Starts working instantly upon application to roots and foliage to feed active vegetative growth.',
      highlight: 'Fast Acting',
    },
    {
      icon: Layers,
      title: 'Balanced NPK 24-8-16',
      desc: 'Formulated with 24% Nitrogen for leaf growth, 8% Phosphorus for roots, and 16% Potassium for stamina.',
      highlight: 'Optimal Ratio',
    },
    {
      icon: SunMedium,
      title: 'Indoor & Outdoor Versatility',
      desc: 'Designed for potted houseplants (1/2 tsp/gal) and outdoor garden beds (1 tbsp/gal for ~600 sq. ft.).',
      highlight: 'Dual Application',
    },
    {
      icon: Flower2,
      title: 'All Plant Compatibility',
      desc: 'Works on roses, annual & perennial blooms, tomatoes, peppers, houseplants, trees, and shrubs.',
      highlight: 'Universal Use',
    },
    {
      icon: Droplets,
      title: 'Water-Soluble Granules',
      desc: 'Powder dissolves smoothly into water with zero clump residue. Works with standard cans or Garden Feeders.',
      highlight: 'Easy Mixing',
    },
    {
      icon: Award,
      title: '40+ Years Trusted Brand',
      desc: 'Proven heritage relied on by millions of home gardeners with visible greening results within weeks.',
      highlight: 'Trusted Brand',
    },
  ];

  return (
    <section id="benefits" className="py-12 md:py-16 bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200">
            Core Features & Advantages
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3">
            Why Gardeners Rely On Miracle-Gro All Purpose
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Factual benefits engineered to help your garden reach its full blooming and fruiting potential.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-emerald-50/50 p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                      {b.highlight}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                    {b.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs text-emerald-800 font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Product specification</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
