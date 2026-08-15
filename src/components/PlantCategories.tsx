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
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
    {
      id: 'flowers',
      name: 'Flowers',
      emoji: '🌸',
      title: 'Annual & Perennial Blooms',
      desc: 'Provides water-soluble nutrients for container flowers, window boxes, hanging baskets, and bedded perennials.',
      tip: 'Water-soluble feed helps nourish blooming plants in container pots where soil nutrients leach out quickly.',
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
    {
      id: 'vegetables',
      name: 'Vegetables',
      emoji: '🥕',
      title: 'Tomatoes, Peppers & Edibles',
      desc: 'Suitable for vegetable gardens, herb containers, raised garden beds, and fruiting crops.',
      tip: 'Apply to soil at root level during active growth according to label guidelines.',
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
    {
      id: 'houseplants',
      name: 'Houseplants',
      emoji: '🪴',
      title: 'Indoor Potted Plants',
      desc: 'Can be mixed at indoor plant dilution strength to feed potted tropicals, monstera, pothos, ficus, and foliage.',
      tip: 'Use half-strength or specific indoor dosage instructions listed on package label for indoor foliage.',
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
    {
      id: 'trees',
      name: 'Trees',
      emoji: '🌳',
      title: 'Ornamental & Young Trees',
      desc: 'Delivers essential nutrients to developing root zones of young shade trees, fruit saplings, and landscape trees.',
      tip: 'Soak root drip line area thoroughly as directed on the manufacturer packaging.',
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
    {
      id: 'shrubs',
      name: 'Shrubs',
      emoji: '🌿',
      title: 'Woody Shrubs & Hedges',
      desc: 'Supports healthy green leaf foliage and branch growth across outdoor decorative shrubs and hedges.',
      tip: 'Best applied during active spring and summer growing periods.',
      tagColor: 'bg-[#E1F5EE] text-[#085041] border border-[#CBEADF]',
    },
  ];

  const [activeTab, setActiveTab] = useState<string>('roses');

  const selectedCategory = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section id="plants" className="py-12 md:py-16 bg-white border-b border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Plant Compatibility
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mt-3">
            Designed for All Indoor & Outdoor Plants
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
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
                className={`min-h-[44px] px-4 py-2.5 rounded-[8px] font-medium text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#085041] text-white shadow-2xs font-semibold'
                    : 'bg-[#FAFAF7] text-[#4A4A4A] hover:bg-white hover:text-[#1A1A1A] border border-[#E5E5E0]'
                }`}
              >
                <span className="text-lg">{c.emoji}</span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Feature Card */}
        <div className="bg-[#FAFAF7] p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl p-2.5 bg-white rounded-[8px] border border-[#E5E5E0] shadow-2xs">
                  {selectedCategory.emoji}
                </span>
                <div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-[6px] uppercase tracking-wide ${selectedCategory.tagColor}`}>
                    Category Overview
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1A1A1A] mt-1">
                    {selectedCategory.title}
                  </h3>
                </div>
              </div>

              <p className="text-[#4A4A4A] text-base leading-relaxed">
                {selectedCategory.desc}
              </p>

              <div className="bg-white p-3.5 rounded-[8px] border border-[#E5E5E0] flex items-start gap-2.5 text-xs sm:text-sm text-[#4A4A4A]">
                <Info className="w-4 h-4 text-[#085041] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#085041] block font-semibold">Application Tip:</strong>
                  <span>{selectedCategory.tip}</span>
                </div>
              </div>
            </div>

            {/* CTA Button in Category Card */}
            <div className="md:col-span-4 flex flex-col justify-center items-center md:items-end">
              <AmazonCtaButton
                id={`plant-category-cta-${selectedCategory.id}`}
                onClick={() => handleAmazonRedirect(`Plant Category - ${selectedCategory.name}`, onNotify)}
                text="See Price on Amazon"
              />
              <span className="text-[11px] text-[#5F5F5A] mt-2 text-center md:text-right">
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
              className={`p-3 rounded-[8px] border cursor-pointer transition-all ${
                activeTab === cat.id
                  ? 'bg-[#E1F5EE] border-2 border-[#085041] font-bold text-[#085041] shadow-2xs'
                  : 'bg-white border-[#E5E5E0] hover:border-[#D8D8D0] text-[#4A4A4A]'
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
