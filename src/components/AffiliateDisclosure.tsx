import React from 'react';
import { Info } from 'lucide-react';

export const AffiliateDisclosure: React.FC = () => {
  return (
    <div className="bg-slate-100 border-t border-slate-200 py-6 px-4">
      <div className="max-w-4xl mx-auto flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-600">
        <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-relaxed">
          <strong className="text-slate-800">Affiliate Disclosure:</strong> As an Amazon Associate, we may earn from qualifying purchases made through links on this page. This does not affect the price you pay.
        </p>
      </div>
    </div>
  );
};
