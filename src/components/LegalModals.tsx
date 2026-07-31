import React from 'react';
import { X, ShieldCheck, Mail, Info, FileText } from 'lucide-react';
import { LegalModalType } from '../types';

interface LegalModalsProps {
  activeModal: LegalModalType['type'];
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeModal, onClose }) => {
  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {activeModal === 'about' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <Info className="w-7 h-7" />
              <h3 className="font-display font-bold text-2xl text-slate-900">About Our Plant Guide</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Garden Plant Guide is an independent publication dedicated to testing, organizing, and evaluating garden plant care products, fertilizers, and plant food options for home gardeners.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our goal is to deliver clear, factual, mobile-optimized guides that help gardeners choose the right feeding solutions for flowers, vegetables, houseplants, trees, and shrubs without marketing hyperbole.
            </p>
          </div>
        )}

        {activeModal === 'contact' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <Mail className="w-7 h-7" />
              <h3 className="font-display font-bold text-2xl text-slate-900">Contact Us</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Have questions or feedback regarding our plant care guides or recommendations?
            </p>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-900 space-y-1">
              <div><strong>Email Inquiries:</strong> contact@gardenplantguide.example</div>
              <div><strong>Response Time:</strong> 1-2 business days</div>
            </div>
          </div>
        )}

        {activeModal === 'privacy' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <ShieldCheck className="w-7 h-7" />
              <h3 className="font-display font-bold text-2xl text-slate-900">Privacy Policy</h3>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We respect your privacy. This website does not require user registration, passwords, or stored credit card data.
            </p>
            <h4 className="font-semibold text-slate-900 text-sm">Analytics & Cookies</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              We may use standard Google Analytics (GA4) aggregated metrics to count page visits and outbound affiliate link clicks. No personally identifiable personal information is sold or transmitted to third parties.
            </p>
          </div>
        )}

        {activeModal === 'disclosure' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <FileText className="w-7 h-7" />
              <h3 className="font-display font-bold text-2xl text-slate-900">Amazon Affiliate Disclosure</h3>
            </div>
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-slate-800 text-sm leading-relaxed">
              <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              When you click on affiliate links on this site and make a purchase on Amazon, we may receive a small commission from Amazon at no extra cost to you. This financial support enables us to keep our plant guide content free, updated, and accessible for home gardeners.
            </p>
          </div>
        )}

        {activeModal === 'terms' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <FileText className="w-7 h-7" />
              <h3 className="font-display font-bold text-2xl text-slate-900">Terms of Use</h3>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              By accessing Garden Plant Guide, you acknowledge that all information provided is for educational and informational purposes. Always read product labels and instructions provided on the physical Miracle-Gro package prior to mixing or applying fertilizer.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-emerald-700 text-white font-semibold rounded-xl text-sm hover:bg-emerald-800"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
