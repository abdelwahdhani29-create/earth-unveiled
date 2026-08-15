import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Check, Package, Sparkles, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';
import boxFrontImg from '../assets/images/miracle_gro_box_front_1785513501822.jpg';
import lifestyleImg from '../assets/images/miracle_gro_lifestyle_1785513515878.jpg';
import usageImg from '../assets/images/miracle_gro_usage_1785513530549.jpg';
import contentsImg from '../assets/images/miracle_gro_contents_1785513547682.jpg';

interface ProductGalleryProps {
  onNotify?: (loc: string) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ onNotify }) => {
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
    <section id="product-gallery" className="py-12 md:py-16 bg-[#FAFAF7] border-y border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Official Product Photography & Details
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] mt-3">
            Product Visual Gallery
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
            Explore authentic images of the 1.5 lb Miracle-Gro box packaging, dosage measuring spoon, and application methods.
          </p>
        </div>

        {/* Gallery Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-[12px] border border-[#E5E5E0] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          
          {/* Main Showcase Image */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full aspect-square max-w-md sm:max-w-lg rounded-[12px] overflow-hidden bg-[#FAFAF7] border-[1.5px] border-[#D8D8D0] shadow-inner group">
              
              {/* Image Badge */}
              <div className="absolute top-4 left-4 z-10 bg-[#E1F5EE] text-[#085041] text-xs font-bold px-3 py-1.5 rounded-[8px] border border-[#CBEADF] flex items-center gap-1.5 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#085041]" />
                <span>{selectedImage.badge}</span>
              </div>

              {/* Main Image */}
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 cursor-pointer"
                onClick={() => setIsLightboxOpen(true)}
              />

              {/* Zoom Button overlay */}
              <button
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-[#1A1A1A] p-2.5 rounded-[8px] shadow-sm border border-[#D8D8D0] flex items-center gap-2 text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
                title="Zoom photo"
              >
                <ZoomIn className="w-4 h-4 text-[#085041]" />
                <span className="hidden sm:inline">Click to Enlarge</span>
              </button>
            </div>

            {/* Thumbnail Navigation Row */}
            <div className="grid grid-cols-4 gap-3 mt-4 w-full max-w-md sm:max-w-lg">
              {galleryImages.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative aspect-square rounded-[8px] overflow-hidden border transition-all cursor-pointer ${
                    selectedIndex === idx
                      ? 'border-2 border-[#085041] ring-2 ring-[#085041]/20 scale-102 shadow-xs'
                      : 'border-[#E5E5E0] opacity-80 hover:opacity-100 hover:border-[#D8D8D0]'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {selectedIndex === idx && (
                    <div className="absolute inset-0 bg-[#085041]/5 pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Details & Specs Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-bold text-[#085041] uppercase tracking-wider bg-[#E1F5EE] px-3 py-1 rounded-[8px] border border-[#CBEADF]">
                Image {selectedIndex + 1} of {galleryImages.length}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A1A1A] mt-2">
                {selectedImage.title}
              </h3>
              <p className="text-[#4A4A4A] text-sm leading-relaxed mt-2">
                {selectedImage.description}
              </p>
            </div>

            {/* Key Factual Highlights */}
            <div className="bg-[#FAFAF7] p-4 rounded-[12px] border border-[#E5E5E0] space-y-2.5 text-xs text-[#4A4A4A]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#085041] shrink-0" />
                <span><strong className="text-[#1A1A1A]">Pack Format:</strong> 6 containers × 1.5 lbs. each (3 lbs. total)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#085041] shrink-0" />
                <span><strong className="text-[#1A1A1A]">Dimensions:</strong> 3.75" × 3.75" × 5.5" per box</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#085041] shrink-0" />
                <span><strong className="text-[#1A1A1A]">Includes:</strong> Double-sided measuring spoon & water-soluble powder</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#085041] shrink-0" />
                <span><strong className="text-[#1A1A1A]">NPK Balance:</strong> 24-8-16 instant plant nourishment</span>
              </div>
            </div>

            {/* CTA button */}
            {onNotify && (
              <div className="pt-2">
                <AmazonCtaButton
                  id="gallery-amazon-cta"
                  onClick={() => handleAmazonRedirect('Product Gallery CTA', onNotify)}
                  text="See Price on Amazon"
                  fullWidth={true}
                  showRating={true}
                />
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Lightbox Fullscreen Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-white text-[#1A1A1A] rounded-[12px] p-6 border border-[#E5E5E0] shadow-2xl flex flex-col items-center">
            
            {/* Close button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 p-2 bg-[#FAFAF7] hover:bg-slate-200 text-[#4A4A4A] hover:text-[#1A1A1A] rounded-full transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-4">
              <span className="text-xs font-bold text-[#085041] uppercase tracking-widest bg-[#E1F5EE] px-3 py-1 rounded-[8px] border border-[#CBEADF]">
                {selectedImage.badge}
              </span>
              <h3 className="text-xl font-extrabold text-[#1A1A1A] mt-2">{selectedImage.title}</h3>
            </div>

            {/* Large Image View */}
            <div className="relative w-full aspect-square max-h-[60vh] flex items-center justify-center bg-[#FAFAF7] rounded-[12px] overflow-hidden mb-4 border border-[#E5E5E0]">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {/* Prev / Next Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-3 bg-white/90 hover:bg-white text-[#1A1A1A] p-3 rounded-full border border-[#D8D8D0] shadow-md transition-colors cursor-pointer"
                title="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 bg-white/90 hover:bg-white text-[#1A1A1A] p-3 rounded-full border border-[#D8D8D0] shadow-md transition-colors cursor-pointer"
                title="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Description */}
            <p className="text-[#4A4A4A] text-xs sm:text-sm text-center max-w-xl">
              {selectedImage.description}
            </p>

          </div>
        </div>
      )}
    </section>
  );
};
