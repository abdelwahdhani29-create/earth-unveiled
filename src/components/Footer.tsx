import React from 'react';
import { Sprout } from 'lucide-react';
import { LegalModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: LegalModalType['type']) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="bg-[#FAFAF7] text-[#4A4A4A] py-12 px-4 border-t border-[#E5E5E0]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        
        {/* Brand Info */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2 text-[#1A1A1A] font-display font-bold text-lg">
            <div className="w-7 h-7 rounded-[6px] bg-[#085041] text-white flex items-center justify-center">
              <Sprout className="w-4 h-4" />
            </div>
            <span>Garden Plant Guide</span>
          </div>
          <p className="text-xs sm:text-sm text-[#5F5F5A] leading-relaxed max-w-md">
            An independent consumer guide focused on practical plant fertilizer recommendations for indoor and outdoor home gardeners.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-4 space-y-2 text-xs sm:text-sm">
          <h4 className="font-bold text-[#1A1A1A] uppercase tracking-wider text-xs mb-3">
            Information & Legal
          </h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onOpenModal('about')} className="hover:text-[#085041] transition-colors cursor-pointer text-[#4A4A4A]">
                About Our Plant Guide
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('contact')} className="hover:text-[#085041] transition-colors cursor-pointer text-[#4A4A4A]">
                Contact & Inquiries
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('privacy')} className="hover:text-[#085041] transition-colors cursor-pointer text-[#4A4A4A]">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('disclosure')} className="hover:text-[#085041] transition-colors cursor-pointer text-[#4A4A4A]">
                Amazon Affiliate Disclosure
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('terms')} className="hover:text-[#085041] transition-colors cursor-pointer text-[#4A4A4A]">
                Terms of Use
              </button>
            </li>
          </ul>
        </div>

        {/* Note */}
        <div className="md:col-span-3 text-xs space-y-2">
          <h4 className="font-bold text-[#1A1A1A] uppercase tracking-wider text-xs mb-3">
            Disclaimer
          </h4>
          <p className="text-[#5F5F5A] leading-relaxed">
            Miracle-Gro® is a registered trademark of The Scotts Company LLC. We are an independent review and recommendation resource not directly affiliated with or endorsed by Scotts Miracle-Gro.
          </p>
        </div>

      </div>

      <div className="max-w-6xl mx-auto pt-6 border-t border-[#E5E5E0] text-center text-[11px] text-[#5F5F5A] flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Garden Plant Guide. All rights reserved.</span>
        <span>Independent Affiliate Recommendation Website</span>
      </div>
    </footer>
  );
};
