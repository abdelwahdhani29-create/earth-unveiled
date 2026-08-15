import React from 'react';
import { ExternalLink, Activity, Check } from 'lucide-react';
import { AMAZON_AFFILIATE_LINK } from '../utils/analytics';

interface TrackingToastProps {
  location: string | null;
  onDismiss: () => void;
}

export const TrackingToast: React.FC<TrackingToastProps> = ({ location, onDismiss }) => {
  if (!location) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm w-full bg-white text-[#1A1A1A] p-4 rounded-[12px] shadow-2xl border-[1.5px] border-[#085041] animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-[8px] bg-[#E1F5EE] text-[#085041] border border-[#CBEADF] flex items-center justify-center shrink-0 mt-0.5">
          <Activity className="w-4 h-4 animate-spin" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#085041] uppercase tracking-wider">
              Redirecting to Amazon
            </span>
            <span className="text-[10px] bg-[#E1F5EE] text-[#085041] px-2 py-0.5 rounded-[6px] border border-[#CBEADF] font-semibold">
              GA4 Event Logged
            </span>
          </div>
          <p className="text-xs text-[#4A4A4A] font-medium mt-1">
            Triggered event: <code className="text-[#085041] bg-[#FAFAF7] px-1 py-0.5 rounded border border-[#E5E5E0]">amazon_affiliate_click</code>
          </p>
          <div className="mt-2 text-[11px] text-[#5F5F5A] truncate">
            Target URL: <span className="text-[#1A1A1A] underline">{AMAZON_AFFILIATE_LINK}</span>
          </div>
          <div className="mt-1 text-[10px] text-[#085041] font-medium">
            Click Source: {location}
          </div>
        </div>
      </div>
    </div>
  );
};
