import React, { useState, useEffect } from 'react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';

interface StickyMobileCtaProps {
  onNotify: (loc: string) => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({ onNotify }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Hide sticky CTA when user reaches near footer to prevent overlapping footer disclosures
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      if (documentHeight - scrollPosition < 320) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E5E5E0] px-4 py-2.5 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] transition-all duration-300">
      <div className="max-w-md mx-auto w-full flex flex-col items-center">
        <AmazonCtaButton
          id="sticky-mobile-amazon-cta"
          onClick={() => handleAmazonRedirect('Sticky Mobile Bottom CTA', onNotify)}
          variant="sticky"
          text="See Price on Amazon"
          productName="Miracle-Gro Water Soluble All Purpose Plant Food"
          showRating={true}
          fullWidth={true}
        />
      </div>
    </div>
  );
};

