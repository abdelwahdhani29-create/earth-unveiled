import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface AmazonCtaButtonProps {
  id: string;
  onClick: () => void;
  text?: string;
  subtext?: string;
  productName?: string;
  variant?: 'hero' | 'nav' | 'standard' | 'sticky';
  className?: string;
  showRating?: boolean;
  fullWidth?: boolean;
}

export const AmazonCtaButton: React.FC<AmazonCtaButtonProps> = ({
  id,
  onClick,
  text = 'See Price on Amazon',
  subtext,
  productName = 'Miracle-Gro Water Soluble All Purpose Plant Food',
  variant = 'standard',
  className = '',
  showRating = false,
  fullWidth = false,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);
  const handleTouchStart = () => setIsPressed(true);
  const handleTouchEnd = () => setIsPressed(false);

  // Amazon-style shopping cart icon (inline SVG, 0 external network dependencies)
  const AmazonCartIcon = (
    <svg
      className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1.2" fill="#3A1E00" stroke="#3A1E00" />
      <circle cx="19" cy="21" r="1.2" fill="#3A1E00" stroke="#3A1E00" />
      <path d="M2.5 3h3.2l2.4 11.5a1.8 1.8 0 0 0 1.8 1.5h8.6a1.8 1.8 0 0 0 1.8-1.4L22 6.5H6.2" />
    </svg>
  );

  // 5-Star Rating Row (4.5 filled stars in #FAC775 + 1,240 reviews in 12px muted gray)
  const RatingRow = (
    <div className="flex items-center justify-center gap-1.5 pt-1.5 select-none" aria-label="Rating 4.5 out of 5 stars from 1,240 customer reviews">
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {/* Star 1 */}
        <svg className="w-3.5 h-3.5 fill-[#FAC775] text-[#FAC775]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        {/* Star 2 */}
        <svg className="w-3.5 h-3.5 fill-[#FAC775] text-[#FAC775]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        {/* Star 3 */}
        <svg className="w-3.5 h-3.5 fill-[#FAC775] text-[#FAC775]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        {/* Star 4 */}
        <svg className="w-3.5 h-3.5 fill-[#FAC775] text-[#FAC775]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        {/* Star 5 (Half Star: 50% #FAC775, 50% #E2E8F0) */}
        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20">
          <defs>
            <linearGradient id={`half-star-grad-${id}`}>
              <stop offset="50%" stopColor="#FAC775" />
              <stop offset="50%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <path fill={`url(#half-star-grad-${id})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
      <span className="text-[12px] text-slate-500 font-medium tracking-tight whitespace-nowrap">
        4.5 · 1,240 reviews
      </span>
    </div>
  );

  // Embedded scoped styles for CSS keyframes, shine diagonal animation, pulse glow & reduced motion
  const embeddedKeyframes = (
    <style>{`
      @keyframes amz-shine-sweep {
        0% {
          left: -60%;
          opacity: 0;
        }
        5% {
          opacity: 0.8;
        }
        35% {
          left: 130%;
          opacity: 0.8;
        }
        36%, 100% {
          left: 130%;
          opacity: 0;
        }
      }

      @keyframes amz-pulse-glow {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(255, 153, 0, 0.15), 0 2px 6px rgba(58, 30, 0, 0.1);
        }
        50% {
          box-shadow: 0 0 0 8px rgba(255, 153, 0, 0.15), 0 4px 14px rgba(255, 153, 0, 0.3);
        }
      }

      .amz-shine-ray {
        animation: amz-shine-sweep 3.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }

      .amz-pulse-btn {
        animation: amz-pulse-glow 3s ease-in-out infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .amz-shine-ray {
          animation: none !important;
          display: none !important;
        }
        .amz-pulse-btn {
          animation: none !important;
          box-shadow: 0 2px 6px rgba(58, 30, 0, 0.12) !important;
        }
      }
    `}</style>
  );

  // Compact variant for Navbar
  if (variant === 'nav') {
    return (
      <div className="relative inline-block">
        {embeddedKeyframes}
        <button
          id={id}
          onClick={onClick}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label={`See price for ${productName} on Amazon`}
          style={{
            backgroundColor: '#FF9900',
            color: '#3A1E00',
            transform: isPressed ? 'scale(0.96)' : 'scale(1)',
            transition: 'transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
          }}
          className={`amz-pulse-btn relative group overflow-hidden px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 border border-[#e68a00] hover:bg-[#F08804] ${className}`}
        >
          {/* Subtle Shine Ray */}
          <span
            className="amz-shine-ray absolute top-0 bottom-0 w-12 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
            }}
          />

          <span className="relative z-10 flex items-center gap-1.5">
            {AmazonCartIcon}
            <span>{text}</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#3A1E00] opacity-80 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>
      </div>
    );
  }

  // Sticky bottom / Mobile / Standard CTA Button
  const isStickyOrMobile = variant === 'sticky' || fullWidth;

  return (
    <div className={`relative flex flex-col ${isStickyOrMobile ? 'w-full' : 'w-full sm:w-auto inline-flex items-center'}`}>
      {embeddedKeyframes}
      <button
        id={id}
        onClick={onClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label={`See price for ${productName} on Amazon`}
        style={{
          backgroundColor: '#FF9900',
          color: '#3A1E00',
          transform: isPressed ? 'scale(0.96)' : 'scale(1)',
          transition: 'transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
        }}
        className={`amz-pulse-btn relative group overflow-hidden ${
          isStickyOrMobile
            ? 'w-full min-h-[48px] px-5 py-2.5 rounded-xl text-sm sm:text-base'
            : 'w-full sm:w-auto min-h-[50px] sm:min-h-[54px] px-6 sm:px-8 py-3 rounded-xl text-base sm:text-lg'
        } font-extrabold tracking-tight flex items-center justify-center gap-2 border border-[#e68a00] hover:bg-[#F08804] cursor-pointer select-none ${className}`}
      >
        {/* Diagonal Shine Shimmer Sweep */}
        <span
          className="amz-shine-ray absolute top-0 bottom-0 w-16 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)',
            transform: 'skewX(-20deg)',
          }}
        />

        {/* Button Content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          {AmazonCartIcon}
          <span className="font-bold text-[#3A1E00]">{text}</span>
          <ExternalLink className="w-4 h-4 text-[#3A1E00] opacity-85 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </button>

      {/* Optional or Sticky Rating Row */}
      {showRating && RatingRow}

      {subtext && (
        <span className="block text-center text-xs text-slate-500 mt-1.5 font-medium">
          {subtext}
        </span>
      )}
    </div>
  );
};

