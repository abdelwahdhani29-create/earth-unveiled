import React from 'react';
import { ExternalLink, ShoppingCart, Sparkles } from 'lucide-react';

interface AmazonCtaButtonProps {
  id: string;
  onClick: () => void;
  text?: string;
  subtext?: string;
  variant?: 'hero' | 'nav' | 'standard' | 'sticky';
  className?: string;
}

export const AmazonCtaButton: React.FC<AmazonCtaButtonProps> = ({
  id,
  onClick,
  text = 'Check Price on Amazon',
  subtext,
  variant = 'standard',
  className = '',
}) => {
  if (variant === 'nav') {
    return (
      <button
        id={id}
        onClick={onClick}
        className={`relative group overflow-hidden px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white transition-all duration-300 transform active:scale-95 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] border border-emerald-400/40 ${className}`}
      >
        {/* Glow backdrop layer */}
        <span className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 rounded-xl blur-xs opacity-70 group-hover:opacity-100 transition duration-300 animate-pulse" />
        
        {/* Button content */}
        <span className="relative z-10 bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 px-4 py-2 rounded-xl flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
          <span>{text}</span>
          <ExternalLink className="w-3.5 h-3.5 text-emerald-200 group-hover:translate-x-0.5 transition-transform" />
        </span>

        {/* Shimmer sheen */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000" />
      </button>
    );
  }

  if (variant === 'sticky') {
    return (
      <button
        id={id}
        onClick={onClick}
        className={`relative group overflow-hidden min-h-[46px] px-5 rounded-xl font-extrabold text-sm text-slate-950 transition-all duration-300 transform active:scale-95 shadow-[0_0_18px_rgba(245,158,11,0.6)] border border-amber-300 ${className}`}
      >
        {/* Pulsing glow ring */}
        <span className="absolute -inset-0.5 bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-500 rounded-xl blur-xs opacity-80 group-hover:opacity-100 transition duration-300 animate-pulse" />

        <span className="relative z-10 bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 px-4 py-2 rounded-xl flex items-center gap-1.5 font-black">
          <span>{text}</span>
          <ExternalLink className="w-4 h-4 text-slate-950 group-hover:translate-x-0.5 transition-transform" />
        </span>

        {/* Shimmer sweep */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-750" />
      </button>
    );
  }

  // Hero & Standard variant with dual glow rings & shiny animated sheen
  return (
    <div className="relative inline-block w-full sm:w-auto group">
      {/* Outer Glow Halo */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500 opacity-70 blur-md group-hover:opacity-100 transition duration-500 group-hover:blur-lg animate-pulse" />
      
      {/* Main Unique Button Body */}
      <button
        id={id}
        onClick={onClick}
        className={`relative w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:via-teal-500 hover:to-emerald-600 text-white font-black text-base sm:text-lg tracking-wide shadow-2xl transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-3 border border-emerald-300/40 overflow-hidden ${className}`}
      >
        {/* Continuous Shiny Sheen Ray */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-in-out pointer-events-none" />

        {/* Sparkle Icon */}
        <div className="w-7 h-7 rounded-lg bg-emerald-950/60 text-amber-300 flex items-center justify-center border border-amber-400/30 group-hover:scale-110 transition-transform">
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>

        {/* Main Text */}
        <span className="drop-shadow-sm">{text}</span>

        {/* External Link Icon */}
        <ExternalLink className="w-5 h-5 text-emerald-200 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
      </button>

      {subtext && (
        <span className="block text-center text-xs text-slate-400 mt-2 font-medium">
          {subtext}
        </span>
      )}
    </div>
  );
};
