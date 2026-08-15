import React from 'react';
import { GlassWater, Sprout, Calendar, ShieldCheck, Check, ShowerHead } from 'lucide-react';

export const HowToUse: React.FC = () => {
  return (
    <section id="how-to-use" className="py-12 md:py-16 bg-[#FAFAF7] border-b border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Official Dosage & Application Guide
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] mt-3">
            How to Use Miracle-Gro Water Soluble Plant Food
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
            Exact dosage proportions for outdoor garden beds, indoor houseplants, and garden feeder tools.
          </p>
        </div>

        {/* 2 Main Dosage Method Cards: Outdoor vs Indoor */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Outdoor Dosage Card */}
          <div className="bg-white text-[#1A1A1A] p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)] relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#E1F5EE] text-[#085041] px-3 py-1 rounded-[8px] border border-[#CBEADF]">
                  Outdoor Garden Beds & Planters
                </span>
                <Sprout className="w-6 h-6 text-[#085041]" />
              </div>

              <h3 className="font-display font-extrabold text-2xl text-[#1A1A1A] mb-2">
                Outdoor Application Dosage
              </h3>

              <div className="bg-[#FAFAF7] p-4 rounded-[8px] border border-[#E5E5E0] mb-4">
                <span className="text-xs text-[#5F5F5A] uppercase tracking-wide block font-semibold mb-1">
                  Dosage Ratio
                </span>
                <span className="text-2xl font-black text-[#085041] block">
                  1 Tablespoon <span className="text-[#4A4A4A] font-medium text-lg">/ gallon of water</span>
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A4A4A]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#085041] shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Schedule:</strong> Apply every 7 to 14 days during active growth</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#085041] shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Coverage:</strong> Feeds approximately 600 sq. ft. of garden area</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#085041] shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Target Plants:</strong> Roses, perennial flowers, tomatoes, vegetables, trees & shrubs</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E5E0] text-xs text-[#085041] font-semibold flex items-center gap-2">
              <ShowerHead className="w-4 h-4 text-[#085041]" />
              <span>Compatible with Miracle-Gro Garden Feeder attachment</span>
            </div>
          </div>

          {/* Indoor Dosage Card */}
          <div className="bg-white text-[#1A1A1A] p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)] relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 px-3 py-1 rounded-[8px] border border-teal-200">
                  Indoor Houseplants
                </span>
                <GlassWater className="w-6 h-6 text-teal-700" />
              </div>

              <h3 className="font-display font-extrabold text-2xl text-[#1A1A1A] mb-2">
                Indoor Potted Dosage
              </h3>

              <div className="bg-[#FAFAF7] p-4 rounded-[8px] border border-[#E5E5E0] mb-4">
                <span className="text-xs text-[#5F5F5A] uppercase tracking-wide block font-semibold mb-1">
                  Dosage Ratio
                </span>
                <span className="text-2xl font-black text-teal-800 block">
                  1/2 Teaspoon <span className="text-[#4A4A4A] font-medium text-lg">/ gallon of water</span>
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A4A4A]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Schedule:</strong> Apply every 2 weeks to potted houseplants</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Application:</strong> Soak pot soil base directly during routine watering</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-700 shrink-0" />
                  <span><strong className="text-[#1A1A1A]">Target Plants:</strong> Monstera, pothos, ficus, ferns & indoor foliage</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E5E0] text-xs text-teal-800 font-semibold flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-700" />
              <span>Bi-weekly application schedule for potted greens</span>
            </div>
          </div>

        </div>

        {/* Safety & Non-Burn Guarantee Box */}
        <div className="bg-white border border-[#E5E5E0] p-5 rounded-[12px] flex items-start gap-3.5 text-xs sm:text-sm text-[#4A4A4A] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          <ShieldCheck className="w-6 h-6 text-[#085041] shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-[#085041] block text-sm mb-1">
              Safety Guarantee: Will Not Burn Plants
            </span>
            <span className="text-[#4A4A4A] leading-relaxed">
              When used as directed according to the dilution guidelines above, Miracle-Gro Water Soluble All Purpose Plant Food is formulated to be completely plant-friendly and will not burn root systems or leaf tissues.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
