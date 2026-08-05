import React, { useState, useEffect } from 'react';
import { ExternalLink, Tag } from 'lucide-react';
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
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-emerald-200 p-3 shadow-2xl transition-all duration-300">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs font-bold text-slate-900 truncate block">
            Miracle-Gro Plant Food
          </span>
          <span className="text-[11px] text-emerald-700 font-medium truncate block">
            1.5 lbs. (Pack of 6)
          </span>
        </div>

        <AmazonCtaButton
          id="sticky-mobile-amazon-cta"
          onClick={() => handleAmazonRedirect('Sticky Mobile Bottom CTA', onNotify)}
          variant="sticky"
          text="Check the Price"
        />
      </div>
    </div>
  );
};
