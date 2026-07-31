import React, { useState } from 'react';
import { ExternalLink, CheckCircle2, ShieldCheck, Sparkles, ZoomIn, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';
import boxFrontImg from '../assets/images/miracle_gro_box_front_1785513501822.jpg';
import lifestyleImg from '../assets/images/miracle_gro_lifestyle_1785513515878.jpg';
import usageImg from '../assets/images/miracle_gro_usage_1785513530549.jpg';
import contentsImg from '../assets/images/miracle_gro_contents_1785513547682.jpg';

interface HeroProps {
  onNotify: (loc: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNotify }) => {
  const galleryImages = [
    {
      id: 'box-front',
      src: boxFrontImg,
      title: 'Front Box Packaging',
      badge: 'Official 1.5 lb Box',
      description: 'Miracle-Gro Water Soluble All Purpose Plant Food 1.5 lb (680 g) container with iconic yellow and green branding, formula NPK 24-8-16.',
    },
    {
      id: 'lifestyle-houseplants',
      src: lifestyleImg,
      title: 'Indoor Houseplant Setup',
      badge: 'Indoor Application',
      description: 'Compact box footprint (3.75" × 3.75" × 5.5") ideal for storing near indoor potted plants, monsteras, pothos, and succulents.',
    },
    {
      id: 'where-and-how-to-use',
      src: usageImg,
      title: 'Where & How To Use',
      badge: 'Dual Application',
      description: 'Universal application guide for watering cans (1 tbsp/gal outdoor, 1/2 tsp/gal indoor) or Miracle-Gro Garden Feeder attachment.',
    },
    {
      id: 'contents-and-spoon',
      src: contentsImg,
      title: 'Box Contents & Measuring Spoon',
      badge: 'Includes Measuring Spoon',
      description: 'Includes 1 feeder refill packet of blue water-soluble fertilizer powder and a green dual-sided measuring spoon for precise dosing.',
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const selectedImage = galleryImages[selectedIndex];

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="hero" className="relative pt-6 pb-12 md:py-16 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950 text-white overflow-hidden">
      
      {/* Sleek background accent light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-emerald-600/15 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Interactive Product Visual Gallery (In Hero) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-sm sm:max-w-md bg-slate-800/90 p-4 sm:p-5 rounded-3xl border border-slate-700 shadow-2xl flex flex-col items-center">
              
              {/* Header Badge */}
              <div className="w-full flex items-center justify-between mb-3">
                <div className="bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{selectedImage.badge}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">
                  {selectedIndex + 1} / {galleryImages.length} Photos
                </span>
              </div>

              {/* Main Active Image Box */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 shadow-inner group border border-slate-700/80">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                  onClick={() => setIsLightboxOpen(true)}
                  loading="eager"
                />

                {/* Enlarge Overlay Button */}
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute bottom-3 right-3 bg-slate-900/90 hover:bg-slate-950 text-white p-2 sm:px-3 sm:py-1.5 rounded-xl border border-slate-700 shadow-lg flex items-center gap-1.5 text-[11px] font-semibold transition-transform active:scale-95"
                  title="Zoom image"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">Enlarge</span>
                </button>
              </div>

              {/* Photo Title & Caption */}
              <div className="w-full mt-3 text-left">
                <h3 className="text-xs font-bold text-emerald-300 truncate">
                  {selectedImage.title}
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-2 mt-0.5 leading-snug">
                  {selectedImage.description}
                </p>
              </div>

              {/* Thumbnail Selector Grid */}
              <div className="grid grid-cols-4 gap-2.5 mt-3 w-full">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedIndex(idx)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedIndex === idx
                        ? 'border-emerald-400 ring-2 ring-emerald-500/40 scale-105 shadow-md'
                        : 'border-slate-700 opacity-60 hover:opacity-100'
                    }`}
                    title={img.title}
                  >
                    <img
                      src={img.src}
                      alt={img.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Specs Bar Below Photo */}
              <div className="mt-4 w-full bg-slate-900/90 rounded-xl p-2.5 border border-slate-700 flex items-center justify-between text-[11px] text-slate-300">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold">6 Containers × 1.5 lbs.</span>
                </div>
                <span className="text-emerald-300 font-bold bg-emerald-950 px-2 py-0.5 rounded-md border border-emerald-800">
                  NPK 24-8-16
                </span>
              </div>

            </div>
          </div>

          {/* Hero Content */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-left space-y-5 sm:space-y-6">
            
            {/* Category tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 text-emerald-300 text-xs sm:text-sm font-semibold border border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Independent Product Guide & Review</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.12] tracking-tight">
              Instantly Nourish Flowers, Vegetables & Houseplants to <span className="text-emerald-400">Thrive</span>
            </h1>

            {/* Product Subtitle */}
            <h2 className="text-sm sm:text-base font-bold text-emerald-300 tracking-wide">
              Miracle-Gro Water Soluble All Purpose Plant Food (6 Containers × 1.5 lbs. Each)
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              An all-purpose fertilizer powder with a high-potency <strong className="text-white">NPK 24-8-16 formula</strong> designed for all plant types—roses, flowers, garden vegetables, houseplants, trees, and shrubs. Promotes bigger, more beautiful growth instantly.
            </p>

            {/* Key Factual Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NPK 24-8-16 Nitrogen, Phosphorus & Potassium</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Outdoor (1 tbsp/gal) & Indoor (1/2 tsp/gal)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Will not burn plants when used as directed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>96% satisfaction rate from 500+ reviews</span>
              </div>
            </div>

            {/* Primary CTA Area */}
            <div className="pt-3 space-y-3">
              <AmazonCtaButton
                id="hero-primary-amazon-cta"
                onClick={() => handleAmazonRedirect('Hero Primary CTA', onNotify)}
                text="Check Price on Amazon"
              />

              <div className="text-center sm:text-left">
                <p className="text-xs text-slate-400 font-medium">
                  Check current price, bulk multi-packs & availability on Amazon
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  *As an Amazon Associate, we earn from qualifying purchases.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 text-white rounded-3xl p-6 border border-slate-700 shadow-2xl flex flex-col items-center">
            
            {/* Close button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full transition-colors"
              title="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-4">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                {selectedImage.badge}
              </span>
              <h3 className="text-xl font-extrabold text-white mt-1">{selectedImage.title}</h3>
            </div>

            {/* Large Image View */}
            <div className="relative w-full aspect-square max-h-[60vh] flex items-center justify-center bg-black/40 rounded-2xl overflow-hidden mb-4">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {/* Prev / Next Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-3 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full border border-slate-700 transition-colors"
                title="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 bg-slate-900/80 hover:bg-slate-800 text-white p-3 rounded-full border border-slate-700 transition-colors"
                title="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Description */}
            <p className="text-slate-300 text-xs sm:text-sm text-center max-w-xl">
              {selectedImage.description}
            </p>

          </div>
        </div>
      )}
    </section>
  );
};

