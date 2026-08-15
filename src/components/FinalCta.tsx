import React from 'react';
import { ExternalLink, Sprout, ShieldCheck } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';

interface FinalCtaProps {
  onNotify: (loc: string) => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onNotify }) => {
  return (
    <section id="final-cta" className="py-14 md:py-20 bg-[#FAFAF7] text-[#1A1A1A] relative overflow-hidden border-b border-[#E5E5E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="bg-white border-[1.5px] border-[#D8D8D0] p-8 sm:p-12 rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#E1F5EE] text-[#085041] text-xs sm:text-sm font-semibold border border-[#CBEADF]">
            <Sprout className="w-4 h-4 text-[#085041]" />
            <span>Independent Recommendation</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight max-w-2xl mx-auto">
            Ready to Give Your Plants a Little Extra Support?
          </h2>

          <p className="text-[#4A4A4A] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Check the latest product details, price, and availability on Amazon.
          </p>

          <div className="pt-2 max-w-md mx-auto space-y-3">
            <AmazonCtaButton
              id="final-section-amazon-cta"
              onClick={() => handleAmazonRedirect('Final Bottom Section CTA', onNotify)}
              text="See Price on Amazon"
              showRating={true}
            />

            <div className="flex items-center justify-center gap-2 text-xs text-[#5F5F5A]">
              <ShieldCheck className="w-4 h-4 text-[#085041]" />
              <span>Redirects to verified Amazon product listing</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
