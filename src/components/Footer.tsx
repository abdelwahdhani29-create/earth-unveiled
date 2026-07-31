import React from 'react';
import { Sprout } from 'lucide-react';
import { LegalModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: LegalModalType['type']) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        
        {/* Brand Info */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2 text-white font-display font-bold text-lg">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <Sprout className="w-4 h-4" />
            </div>
            <span>Garden Plant Guide</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
            An independent consumer guide focused on practical plant fertilizer recommendations for indoor and outdoor home gardeners.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-4 space-y-2 text-xs sm:text-sm">
          <h4 className="font-semibold text-white uppercase tracking-wider text-xs mb-3">
            Information & Legal
          </h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onOpenModal('about')} className="hover:text-emerald-400 transition-colors">
                About Our Plant Guide
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('contact')} className="hover:text-emerald-400 transition-colors">
                Contact & Inquiries
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('privacy')} className="hover:text-emerald-400 transition-colors">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('disclosure')} className="hover:text-emerald-400 transition-colors">
                Amazon Affiliate Disclosure
              </button>
            </li>
            <li>
              <button onClick={() => onOpenModal('terms')} className="hover:text-emerald-400 transition-colors">
                Terms of Use
              </button>
            </li>
          </ul>
        </div>

        {/* Note */}
        <div className="md:col-span-3 text-xs space-y-2">
          <h4 className="font-semibold text-white uppercase tracking-wider text-xs mb-3">
            Disclaimer
          </h4>
          <p className="text-slate-400 leading-relaxed">
            Miracle-Gro® is a registered trademark of The Scotts Company LLC. We are an independent review and recommendation resource not directly affiliated with or endorsed by Scotts Miracle-Gro.
          </p>
        </div>

      </div>

      <div className="max-w-6xl mx-auto pt-6 border-t border-slate-800 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Garden Plant Guide. All rights reserved.</span>
        <span>Independent Affiliate Recommendation Website</span>
      </div>
    </footer>
  );
};
