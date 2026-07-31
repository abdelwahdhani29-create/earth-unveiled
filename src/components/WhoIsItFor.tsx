import React from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle2, XCircle } from 'lucide-react';

export const WhoIsItFor: React.FC = () => {
  return (
    <section id="who-is-it-for" className="py-12 md:py-16 bg-slate-50 border-b border-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            Honest Fit Analysis
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
            Who Is This Fertilizer Best For?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            An honest evaluation to help you decide if an all-purpose water-soluble feed fits your gardening style.
          </p>
        </div>

        {/* 2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GOOD FOR */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <ThumbsUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-emerald-900">
                    Good Choice For
                  </h3>
                  <p className="text-xs text-emerald-700">Gardeners seeking versatile multi-plant care</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Home Gardeners:</strong> Anyone looking for a reliable everyday fertilizer to feed container plants and garden beds.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Indoor Plant Owners:</strong> People maintaining tropical potted plants, pothos, monstera, and indoor greenery.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Vegetable Gardeners:</strong> People growing tomatoes, bell peppers, herbs, and patio container vegetables.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Flower Growers:</strong> Gardeners wanting to support blooming annuals, perennials, and rose bushes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Multi-Plant Caretakers:</strong> Anyone who prefers a single versatile feed box instead of multiple specialized products.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-100 bg-emerald-50/50 p-3 rounded-xl text-xs text-emerald-800 font-medium">
              ✓ Practical, easy mixing, dual indoor & outdoor compatibility.
            </div>
          </div>

          {/* NOT IDEAL FOR */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                  <ThumbsDown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    Not Ideal For
                  </h3>
                  <p className="text-xs text-slate-500">Gardeners with specific specialized constraints</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Strict Organic Gardeners:</strong> Gardeners who exclusively require 100% certified organic soil inputs or OMRI-listed compost feeds.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Highly Specialized Plants:</strong> Growers needing narrow custom formulas (e.g., acid-loving soil adjusters for blue hydrangeas or orchid-specific bark mists).</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>No-Watering Routines:</strong> Gardeners who prefer slow-release dry granules that only need application once per season.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-xl text-xs text-slate-600 font-medium">
              ℹ Consider your specific plant species and feeding preference before purchasing.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
