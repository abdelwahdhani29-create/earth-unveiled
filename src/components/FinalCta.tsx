import React from 'react';
import { ExternalLink, Sprout, ShieldCheck } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';

interface FinalCtaProps {
  onNotify: (loc: string) => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onNotify }) => {
  return (
    <section id="final-cta" className="py-14 md:py-20 bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-900 text-white relative overflow-hidden">
      
      {/* Decorative ambient blurred circles */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-emerald-400/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-400/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 text-emerald-300 text-xs sm:text-sm font-semibold border border-emerald-700/80">
          <Sprout className="w-4 h-4 text-emerald-400" />
          <span>Independent Recommendation</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Ready to Give Your Plants a Little Extra Support?
        </h2>

        <p className="text-emerald-100/90 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Check the latest product details, price, and availability on Amazon.
        </p>

        <div className="pt-3 max-w-md mx-auto space-y-3">
          <AmazonCtaButton
            id="final-section-amazon-cta"
            onClick={() => handleAmazonRedirect('Final Bottom Section CTA', onNotify)}
            text="Check It Out on Amazon"
          />

          <div className="flex items-center justify-center gap-2 text-xs text-emerald-200/80">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Redirects to verified Amazon product listing</span>
          </div>
        </div>

      </div>
    </section>
  );
};
