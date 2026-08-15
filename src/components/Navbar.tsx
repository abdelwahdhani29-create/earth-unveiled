import React, { useState } from 'react';
import { Sprout, ExternalLink, Menu, X } from 'lucide-react';
import { handleAmazonRedirect } from '../utils/analytics';
import { AmazonCtaButton } from './AmazonCtaButton';

interface NavbarProps {
  onNotify: (loc: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNotify }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E0] shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-[8px] bg-[#085041] flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
            <Sprout className="w-5 h-5 text-[#E1F5EE]" />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-[#1A1A1A] block leading-tight">
              Garden Plant Guide
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#085041] font-bold block">
              Independent Plant Feed Review
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A4A4A]">
          <button onClick={() => scrollToSection('product-gallery')} className="hover:text-[#085041] transition-colors font-semibold text-[#085041]">
            Product Gallery
          </button>
          <button onClick={() => scrollToSection('benefits')} className="hover:text-[#085041] transition-colors">
            Benefits
          </button>
          <button onClick={() => scrollToSection('plants')} className="hover:text-[#085041] transition-colors">
            Plant Types
          </button>
          <button onClick={() => scrollToSection('how-to-use')} className="hover:text-[#085041] transition-colors">
            How To Use
          </button>
          <button onClick={() => scrollToSection('who-is-it-for')} className="hover:text-[#085041] transition-colors">
            Who It's For
          </button>
          <button onClick={() => scrollToSection('faq')} className="hover:text-[#085041] transition-colors">
            FAQ
          </button>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <AmazonCtaButton
            id="nav-amazon-cta"
            onClick={() => handleAmazonRedirect('Navbar Header CTA', onNotify)}
            variant="nav"
            text="See Price on Amazon"
          />
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-[8px] text-[#1A1A1A] hover:bg-[#E1F5EE]/60 focus:outline-hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E5E0] px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <button
            onClick={() => scrollToSection('product-gallery')}
            className="block w-full text-left py-2 text-[#085041] font-bold hover:text-[#085041]/80"
          >
            Product Photo Gallery
          </button>
          <button
            onClick={() => scrollToSection('benefits')}
            className="block w-full text-left py-2 text-[#4A4A4A] font-medium hover:text-[#085041]"
          >
            Quick Benefits
          </button>
          <button
            onClick={() => scrollToSection('plants')}
            className="block w-full text-left py-2 text-[#4A4A4A] font-medium hover:text-[#085041]"
          >
            Supported Plant Categories
          </button>
          <button
            onClick={() => scrollToSection('how-to-use')}
            className="block w-full text-left py-2 text-[#4A4A4A] font-medium hover:text-[#085041]"
          >
            3-Step Application Guide
          </button>
          <button
            onClick={() => scrollToSection('who-is-it-for')}
            className="block w-full text-left py-2 text-[#4A4A4A] font-medium hover:text-[#085041]"
          >
            Good For & Not Ideal For
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="block w-full text-left py-2 text-[#4A4A4A] font-medium hover:text-[#085041]"
          >
            Frequently Asked Questions
          </button>
          <div className="pt-2">
            <AmazonCtaButton
              id="mobile-menu-amazon-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                handleAmazonRedirect('Mobile Nav Menu CTA', onNotify);
              }}
              text="See Price on Amazon"
            />
          </div>
        </div>
      )}
    </header>
  );
};
