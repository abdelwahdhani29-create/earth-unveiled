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
    <div className="fixed top-4 right-4 z-50 max-w-sm w-full bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/50 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
          <Activity className="w-4 h-4 animate-spin" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Redirecting to Amazon
            </span>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-700">
              GA4 Event Logged
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium mt-1">
            Triggered event: <code className="text-amber-300">amazon_affiliate_click</code>
          </p>
          <div className="mt-2 text-[11px] text-slate-400 truncate">
            Target URL: <span className="text-white underline">{AMAZON_AFFILIATE_LINK}</span>
          </div>
          <div className="mt-1 text-[10px] text-emerald-300/80">
            Click Source: {location}
          </div>
        </div>
      </div>
    </div>
  );
};
