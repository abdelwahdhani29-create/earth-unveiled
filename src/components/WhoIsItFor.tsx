import React from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle2, XCircle } from 'lucide-react';

export const WhoIsItFor: React.FC = () => {
  return (
    <section id="who-is-it-for" className="py-12 md:py-16 bg-white border-b border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Honest Fit Analysis
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mt-3">
            Who Is This Fertilizer Best For?
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
            An honest evaluation to help you decide if an all-purpose water-soluble feed fits your gardening style.
          </p>
        </div>

        {/* 2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GOOD FOR */}
          <div className="bg-[#FAFAF7] p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-[8px] bg-[#E1F5EE] text-[#085041] border border-[#CBEADF] flex items-center justify-center font-bold">
                  <ThumbsUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1A1A1A]">
                    Good Choice For
                  </h3>
                  <p className="text-xs text-[#085041] font-semibold">Gardeners seeking versatile multi-plant care</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#4A4A4A]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#085041] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Home Gardeners:</strong> Anyone looking for a reliable everyday fertilizer to feed container plants and garden beds.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#085041] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Indoor Plant Owners:</strong> People maintaining tropical potted plants, pothos, monstera, and indoor greenery.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#085041] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Vegetable Gardeners:</strong> People growing tomatoes, bell peppers, herbs, and patio container vegetables.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#085041] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Flower Growers:</strong> Gardeners wanting to support blooming annuals, perennials, and rose bushes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#085041] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Multi-Plant Caretakers:</strong> Anyone who prefers a single versatile feed box instead of multiple specialized products.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E5E0] bg-white p-3 rounded-[8px] border text-xs text-[#085041] font-semibold">
              ✓ Practical, easy mixing, dual indoor & outdoor compatibility.
            </div>
          </div>

          {/* NOT IDEAL FOR */}
          <div className="bg-[#FAFAF7] p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-[8px] bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center font-bold">
                  <ThumbsDown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1A1A1A]">
                    Not Ideal For
                  </h3>
                  <p className="text-xs text-[#5F5F5A]">Gardeners with specific specialized constraints</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#4A4A4A]">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Strict Organic Gardeners:</strong> Gardeners who exclusively require 100% certified organic soil inputs or OMRI-listed compost feeds.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">Highly Specialized Plants:</strong> Growers needing narrow custom formulas (e.g., acid-loving soil adjusters for blue hydrangeas or orchid-specific bark mists).</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A1A1A]">No-Watering Routines:</strong> Gardeners who prefer slow-release dry granules that only need application once per season.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E5E0] bg-white p-3 rounded-[8px] border text-xs text-[#5F5F5A] font-medium">
              ℹ Consider your specific plant species and feeding preference before purchasing.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
