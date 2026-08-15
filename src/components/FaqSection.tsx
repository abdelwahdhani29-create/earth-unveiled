import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ExternalLink } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';
import { FaqItem } from '../types';

interface FaqSectionProps {
  onNotify: (loc: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onNotify }) => {
  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      question: 'What is the NPK ratio of Miracle-Gro All Purpose Plant Food?',
      answer:
        'The nutrient formula is NPK 24-8-16: 24% Nitrogen (N) for strong leaf and stem growth, 8% Phosphorus (P) for root development, and 16% Potassium (K) for overall plant health and stamina.',
    },
    {
      id: 'faq-2',
      question: 'What is the exact dosage for outdoor plants?',
      answer:
        'For outdoor plants, garden beds, and roses, mix 1 tablespoon of powder per gallon of water. Apply every 7 to 14 days to feed approximately 600 sq. ft. of garden area.',
    },
    {
      id: 'faq-3',
      question: 'What is the exact dosage for indoor houseplants?',
      answer:
        'For indoor potted plants, mix 1/2 teaspoon per gallon of water. Apply to the soil around the base of your indoor houseplants every 2 weeks.',
    },
    {
      id: 'faq-4',
      question: 'Will this fertilizer burn my plants?',
      answer:
        'No. Miracle-Gro Water Soluble All Purpose Plant Food is guaranteed not to burn plants when used according to the label instructions.',
    },
    {
      id: 'faq-5',
      question: 'What are the pack size and container dimensions?',
      answer:
        'This package includes 6 individual containers × 1.5 lbs. each (3 lbs. total). Container dimensions are 3.75" × 3.75" × 5.5".',
    },
    {
      id: 'faq-6',
      question: 'Can I use this with the Miracle-Gro Garden Feeder?',
      answer:
        'Yes. The water-soluble powder is fully compatible with the Miracle-Gro Garden Feeder attachment for fast coverage of larger garden areas.',
    },
    {
      id: 'faq-7',
      question: 'How fast will I see results in my garden?',
      answer:
        'Because the formula is water-soluble, it starts working instantly upon application to roots and foliage. Most gardeners observe visibly greener, healthier growth within weeks.',
    },
    {
      id: 'faq-8',
      question: 'Where can I check the current Amazon price and availability?',
      answer:
        'You can check real-time pricing, multi-pack options, and stock status directly on Amazon by clicking any of the "See Price on Amazon" buttons on this guide.',
    },
  ];

  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-12 md:py-16 bg-white border-b border-[#E5E5E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#085041] bg-[#E1F5EE] px-3.5 py-1.5 rounded-[8px] border border-[#CBEADF]">
            Product FAQ & Usage Answers
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base mt-2">
            Clear, factual answers regarding dosage, NPK ratios, and plant safety.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-[#E5E5E0] rounded-[12px] overflow-hidden transition-all duration-200 hover:border-[#D8D8D0] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 sm:p-5 font-bold text-[#1A1A1A] text-base flex items-center justify-between gap-4 bg-white hover:bg-[#FAFAF7] focus:outline-hidden cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-5 h-5 text-[#085041] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#5F5F5A] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#085041]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-[#4A4A4A] text-sm sm:text-base leading-relaxed border-t border-[#E5E5E0] bg-[#FAFAF7]">
                    <p>{faq.answer}</p>
                    {faq.id === 'faq-8' && (
                      <div className="mt-3">
                        <AmazonCtaButton
                          id="faq-item-amazon-cta"
                          onClick={() => handleAmazonRedirect('FAQ Item CTA', onNotify)}
                          variant="nav"
                          text="See Price on Amazon"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Notice */}
        <div className="mt-8 text-center text-xs text-[#5F5F5A]">
          * Always consult the official Miracle-Gro printed container label for up-to-date instructions.
        </div>

      </div>
    </section>
  );
};
