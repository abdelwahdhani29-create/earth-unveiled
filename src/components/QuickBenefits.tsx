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
    <section id="benefits" className="py-12 md:py-16 bg-white border-b border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Core Features & Advantages
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] mt-3">
            Why Gardeners Rely On Miracle-Gro All Purpose
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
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
                className="bg-[#FAFAF7] hover:bg-white p-6 rounded-[12px] border border-[#E5E5E0] hover:border-[#D8D8D0] transition-all duration-300 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-[8px] bg-[#E1F5EE] text-[#085041] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform border border-[#CBEADF]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#085041] bg-white px-2.5 py-1 rounded-[8px] border border-[#D8D8D0]">
                      {b.highlight}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#1A1A1A] mb-2">
                    {b.title}
                  </h3>
                  <p className="text-[#4A4A4A] text-xs sm:text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5E0] flex items-center gap-1.5 text-xs text-[#085041] font-semibold">
                  <Check className="w-3.5 h-3.5 text-[#085041]" />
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
