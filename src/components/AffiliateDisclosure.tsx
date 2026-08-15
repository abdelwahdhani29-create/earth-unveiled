import React from 'react';
import { Info } from 'lucide-react';

export const AffiliateDisclosure: React.FC = () => {
  return (
    <div className="bg-[#FAFAF7] border-t border-[#E5E5E0] py-6 px-4">
      <div className="max-w-4xl mx-auto flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#4A4A4A]">
        <Info className="w-5 h-5 text-[#085041] shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-relaxed">
          <strong className="text-[#1A1A1A]">Affiliate Disclosure:</strong> As an Amazon Associate, we may earn from qualifying purchases made through links on this page. This does not affect the price you pay.
        </p>
      </div>
    </div>
  );
};
