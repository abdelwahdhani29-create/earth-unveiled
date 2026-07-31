import React from 'react';
import { Leaf } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div id="announcement-bar" className="bg-emerald-900 text-emerald-100 py-2.5 px-4 text-center text-xs sm:text-sm font-medium border-b border-emerald-800 flex items-center justify-center gap-2 shadow-sm">
      <Leaf className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
      <span>Looking for an easy all-purpose plant food?</span>
      <span className="hidden sm:inline-block bg-emerald-800 text-emerald-200 text-[11px] px-2 py-0.5 rounded-full font-semibold border border-emerald-700">
        Gardener's Guide
      </span>
    </div>
  );
};
