import React from 'react';
import { Star, Award, TrendingUp, ShieldCheck, ThumbsUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface CustomerFeedbackProps {
  onNotify?: (loc: string) => void;
}

export const CustomerFeedback: React.FC<CustomerFeedbackProps> = () => {
  const metrics = [
    {
      percentage: '96%',
      label: 'High Effectiveness',
      desc: 'Users report noticeable, rapid plant growth and bloom vitality across gardens.',
      color: 'bg-emerald-600',
    },
    {
      percentage: '97%',
      label: 'Quality & Reliability',
      desc: 'Praise for consistent water-solubility, shelf-life, and brand trust over 40+ years.',
      color: 'bg-teal-600',
    },
    {
      percentage: '87%',
      label: 'Healthier & Greener',
      desc: 'Observed darker, greener foliage and vibrant leaf restoration within weeks.',
      color: 'bg-green-600',
    },
    {
      percentage: '99%',
      label: 'Plant-Friendly Balance',
      desc: 'Gentle on roots when used as directed; zero plant burns across all plant types.',
      color: 'bg-emerald-700',
    },
  ];

  const highlights = [
    {
      quote: "My indoor monsteras and pothos doubled in foliage within weeks. I even grew a 13-foot sunflower in my backyard with this exact formula!",
      author: "Verified Customer Review",
      tag: "13-Foot Sunflower Growing Success",
    },
    {
      quote: "Extremely cost-efficient powder format compared to liquid feeds. A single box lasts through an entire season of watering.",
      author: "Verified Amazon Buyer",
      tag: "Great Value for Money",
    },
    {
      quote: "Miracle-Gro has been my trusted plant food for over 40 years. Dissolves instantly in water without leaving gritty residue at the bottom.",
      author: "Master Gardener Review",
      tag: "40+ Years Brand Legacy",
    },
  ];

  return (
    <section id="customer-feedback" className="py-12 md:py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Sleek background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-emerald-900/20 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1.5 rounded-full border border-emerald-800">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>Based on 500+ Verified Reviews</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Customer Feedback & Satisfaction Insights
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Real feedback metrics from home gardeners who use Miracle-Gro Water Soluble Plant Food.
          </p>
        </div>

        {/* Metric Gauge Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-display text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                    {m.percentage}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-800">
                    <ThumbsUp className="w-4 h-4" />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-3">
                  <div
                    className={`h-full ${m.color} rounded-full`}
                    style={{ width: m.percentage }}
                  />
                </div>

                <h3 className="font-bold text-base text-white mb-1">{m.label}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{m.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified buyer metric</span>
              </div>
            </div>
          ))}
        </div>

        {/* Review Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-slate-800 to-slate-800/90 p-6 rounded-2xl border border-emerald-900/40 hover:border-emerald-700/60 transition-all flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-200 text-sm leading-relaxed italic mb-4">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">{item.author}</span>
                <span className="bg-emerald-950 text-emerald-300 font-semibold px-2.5 py-1 rounded-md text-[11px] border border-emerald-800">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
