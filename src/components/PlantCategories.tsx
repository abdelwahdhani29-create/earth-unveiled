import React, { useState } from 'react';
import { ExternalLink, Info, Check } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';

interface PlantCategoriesProps {
  onNotify: (loc: string) => void;
}

export const PlantCategories: React.FC<PlantCategoriesProps> = ({ onNotify }) => {
  const categories = [
    {
      id: 'roses',
      name: 'Roses',
      emoji: '🌹',
      title: 'Outdoor & Hybrid Roses',
      desc: 'Formulated to supply essential nitrogen, phosphorus, and potassium required for steady stem development and flower formation.',
      tip: 'Feed every 7–14 days during active blooming season as instructed on the package.',
      bgGradient: 'from-rose-50 to-rose-100/50',
      borderColor: 'border-rose-200',
      tagColor: 'bg-rose-100 text-rose-800',
    },
    {
      id: 'flowers',
      name: 'Flowers',
      emoji: '🌸',
      title: 'Annual & Perennial Blooms',
      desc: 'Provides water-soluble nutrients for container flowers, window boxes, hanging baskets, and bedded perennials.',
      tip: 'Water-soluble feed helps nourish blooming plants in container pots where soil nutrients leach out quickly.',
      bgGradient: 'from-fuchsia-50 to-pink-100/50',
      borderColor: 'border-fuchsia-200',
      tagColor: 'bg-fuchsia-100 text-fuchsia-800',
    },
    {
      id: 'vegetables',
      name: 'Vegetables',
      emoji: '🥕',
      title: 'Tomatoes, Peppers & Edibles',
      desc: 'Suitable for vegetable gardens, herb containers, raised garden beds, and fruiting crops.',
      tip: 'Apply to soil at root level during active growth according to label guidelines.',
      bgGradient: 'from-amber-50 to-orange-100/50',
      borderColor: 'border-amber-200',
      tagColor: 'bg-amber-100 text-amber-800',
    },
    {
      id: 'houseplants',
      name: 'Houseplants',
      emoji: '🪴',
      title: 'Indoor Potted Plants',
      desc: 'Can be mixed at indoor plant dilution strength to feed potted tropicals, monstera, pothos, ficus, and foliage.',
      tip: 'Use half-strength or specific indoor dosage instructions listed on package label for indoor foliage.',
      bgGradient: 'from-emerald-50 to-teal-100/50',
      borderColor: 'border-emerald-200',
      tagColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'trees',
      name: 'Trees',
      emoji: '🌳',
      title: 'Ornamental & Young Trees',
      desc: 'Delivers essential nutrients to developing root zones of young shade trees, fruit saplings, and landscape trees.',
      tip: 'Soak root drip line area thoroughly as directed on the manufacturer packaging.',
      bgGradient: 'from-green-50 to-emerald-100/50',
      borderColor: 'border-green-200',
      tagColor: 'bg-green-100 text-green-800',
    },
    {
      id: 'shrubs',
      name: 'Shrubs',
      emoji: '🌿',
      title: 'Woody Shrubs & Hedges',
      desc: 'Supports healthy green leaf foliage and branch growth across outdoor decorative shrubs and hedges.',
      tip: 'Best applied during active spring and summer growing periods.',
      bgGradient: 'from-teal-50 to-cyan-100/50',
      borderColor: 'border-teal-200',
      tagColor: 'bg-teal-100 text-teal-800',
    },
  ];

  const [activeTab, setActiveTab] = useState<string>('roses');

  const selectedCategory = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section id="plants" className="py-12 md:py-16 bg-gradient-to-b from-white via-emerald-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            Plant Compatibility
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
            Designed for All Indoor & Outdoor Plants
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Select a category below to explore how this all-purpose fertilizer fits into your garden care routine.
          </p>
        </div>

        {/* Category Pills Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((c) => {
            const isActive = activeTab === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl font-medium text-sm sm:text-base flex items-center gap-2 transition-all shadow-xs ${
                  isActive
                    ? 'bg-emerald-700 text-white shadow-md scale-105 font-semibold'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                }`}
              >
                <span className="text-lg">{c.emoji}</span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Feature Card */}
        <div className={`bg-gradient-to-br ${selectedCategory.bgGradient} p-6 sm:p-8 rounded-3xl border ${selectedCategory.borderColor} shadow-sm transition-all duration-300`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl p-2 bg-white rounded-2xl shadow-xs">
                  {selectedCategory.emoji}
                </span>
                <div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${selectedCategory.tagColor}`}>
                    Category Overview
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mt-1">
                    {selectedCategory.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-700 text-base leading-relaxed">
                {selectedCategory.desc}
              </p>

              <div className="bg-white/90 p-3.5 rounded-xl border border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-900 block font-semibold">Application Tip:</strong>
                  <span>{selectedCategory.tip}</span>
                </div>
              </div>
            </div>

            {/* CTA Button in Category Card */}
            <div className="md:col-span-4 flex flex-col justify-center items-center md:items-end">
              <AmazonCtaButton
                id={`plant-category-cta-${selectedCategory.id}`}
                onClick={() => handleAmazonRedirect(`Plant Category - ${selectedCategory.name}`, onNotify)}
                text="Check Amazon Price"
              />
              <span className="text-[11px] text-slate-500 mt-2 text-center md:text-right">
                View Miracle-Gro details on Amazon
              </span>
            </div>

          </div>
        </div>

        {/* All Categories Grid Preview */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`p-3 rounded-xl border cursor-pointer transition-all ${
                activeTab === cat.id
                  ? 'bg-emerald-100 border-emerald-400 font-bold text-emerald-900 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-emerald-300 text-slate-700'
              }`}
            >
              <div className="text-2xl mb-1">{cat.emoji}</div>
              <div className="text-xs font-medium">{cat.name}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
