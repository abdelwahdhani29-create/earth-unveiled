import React from 'react';
import { Leaf } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div id="announcement-bar" className="bg-[#E1F5EE] text-[#085041] py-2.5 px-4 text-center text-xs sm:text-sm font-medium border-b border-[#E5E5E0] flex items-center justify-center gap-2">
      <Leaf className="w-4 h-4 text-[#085041] shrink-0" />
      <span>Looking for an easy all-purpose plant food?</span>
      <span className="hidden sm:inline-block bg-white text-[#085041] text-[11px] px-2.5 py-0.5 rounded-[8px] font-bold border border-[#D8D8D0] shadow-2xs">
        Gardener's Guide
      </span>
    </div>
  );
};
