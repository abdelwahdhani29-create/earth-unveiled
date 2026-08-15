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
    <section id="product-highlight" className="py-12 md:py-16 bg-[#FAFAF7] text-[#1A1A1A] relative overflow-hidden border-b border-[#E5E5E0]">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#085041] uppercase tracking-widest bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Factual Specifications & NPK Formula
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] mt-3">
            Miracle-Gro Water Soluble All Purpose Plant Food
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
            Detailed breakdown of nutrient ratios, container dimensions, and official product specifications.
          </p>
        </div>

        {/* NPK Visual Formula Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          
          {/* Nitrogen (N) */}
          <div className="bg-white p-6 rounded-[12px] border border-[#E5E5E0] hover:border-[#D8D8D0] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-[#085041]">24</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-[#E1F5EE] text-[#085041] px-2.5 py-1 rounded-[6px] border border-[#CBEADF]">
                  Nitrogen (N)
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#1A1A1A] mb-1">Leaf & Stem Growth</h3>
              <p className="text-[#4A4A4A] text-xs sm:text-sm leading-relaxed">
                High nitrogen ratio feeds foliage and supports lush, deep green vegetative growth across flowers, crops, and houseplants.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E5E0] text-[11px] text-[#085041] font-semibold">
              Foliage Development
            </div>
          </div>

          {/* Phosphorus (P) */}
          <div className="bg-white p-6 rounded-[12px] border border-[#E5E5E0] hover:border-[#D8D8D0] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-amber-600">8</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 px-2.5 py-1 rounded-[6px] border border-amber-200">
                  Phosphorus (P)
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#1A1A1A] mb-1">Root Development</h3>
              <p className="text-[#4A4A4A] text-xs sm:text-sm leading-relaxed">
                Stimulates early root zone expansion, establishing strong foundation systems for potted and outdoor plants.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E5E0] text-[11px] text-amber-700 font-semibold">
              Root Strength
            </div>
          </div>

          {/* Potassium (K) */}
          <div className="bg-white p-6 rounded-[12px] border border-[#E5E5E0] hover:border-[#D8D8D0] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl font-black font-display text-teal-700">16</span>
                <span className="text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 px-2.5 py-1 rounded-[6px] border border-teal-200">
                  Potassium (K)
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#1A1A1A] mb-1">Overall Plant Health</h3>
              <p className="text-[#4A4A4A] text-xs sm:text-sm leading-relaxed">
                Enhances overall plant vigor, drought resistance, and bloom stamina across all seasonal weather conditions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E5E0] text-[11px] text-teal-800 font-semibold">
              Vigor & Stamina
            </div>
          </div>

        </div>

        {/* Detailed Product Card */}
        <div className="bg-white rounded-[12px] p-6 sm:p-10 border border-[#E5E5E0] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Image & Pack Tag */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-xs sm:max-w-sm bg-[#FAFAF7] p-3 rounded-[12px] shadow-2xs border-[1.5px] border-[#D8D8D0]">
                <span className="absolute -top-3 left-4 bg-[#085041] text-white text-[11px] font-bold px-3 py-1 rounded-[8px] shadow-2xs flex items-center gap-1">
                  <PackageCheck className="w-3.5 h-3.5" />
                  6 Containers × 1.5 lbs. Each
                </span>
                <img
                  src={productBoxImg}
                  alt="Miracle-Gro Water Soluble All Purpose Plant Food Box"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover rounded-[8px] mt-2 border border-[#E5E5E0]"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 space-y-5">
              
              <div>
                <span className="text-xs font-bold text-[#085041] uppercase tracking-widest bg-[#E1F5EE] px-3 py-1 rounded-[8px] border border-[#CBEADF]">
                  Brand & Specifications
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1A1A] mt-2 leading-tight">
                  Miracle-Gro Water Soluble All Purpose Plant Food
                </h3>
                <p className="text-[#085041] font-semibold text-sm mt-1">
                  Pack Size: 6 containers × 1.5 lbs. each (3 lbs. total)
                </p>
              </div>

              {/* Factual Specs Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="bg-[#FAFAF7] p-3 rounded-[8px] border border-[#E5E5E0]">
                  <span className="text-[#5F5F5A] block text-[11px]">Brand</span>
                  <span className="text-[#1A1A1A] font-bold">Miracle-Gro</span>
                </div>
                <div className="bg-[#FAFAF7] p-3 rounded-[8px] border border-[#E5E5E0]">
                  <span className="text-[#5F5F5A] block text-[11px]">Formulation</span>
                  <span className="text-[#1A1A1A] font-bold">Water-soluble powder</span>
                </div>
                <div className="bg-[#FAFAF7] p-3 rounded-[8px] border border-[#E5E5E0]">
                  <span className="text-[#5F5F5A] block text-[11px]">Dimensions</span>
                  <span className="text-[#1A1A1A] font-bold">3.75" × 3.75" × 5.5"</span>
                </div>
                <div className="bg-[#FAFAF7] p-3 rounded-[8px] border border-[#E5E5E0]">
                  <span className="text-[#5F5F5A] block text-[11px]">Safety</span>
                  <span className="text-[#085041] font-bold">Won't burn as directed</span>
                </div>
              </div>

              {/* Factual Features Checklist */}
              <div className="space-y-2 text-xs sm:text-sm text-[#4A4A4A]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-[6px] bg-[#E1F5EE] text-[#085041] border border-[#CBEADF] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Starts working instantly upon application to roots & foliage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-[6px] bg-[#E1F5EE] text-[#085041] border border-[#CBEADF] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Universal formula for roses, flowers, vegetables, houseplants, trees & shrubs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-[6px] bg-[#E1F5EE] text-[#085041] border border-[#CBEADF] flex items-center justify-center shrink-0">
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
                  text="See Price on Amazon"
                  showRating={true}
                />
                <p className="text-xs text-[#5F5F5A] mt-2 text-center sm:text-left">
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
