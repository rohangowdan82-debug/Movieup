import React, { useState } from 'react';
import { Tag, Sparkles, Copy, Check, Ticket, Gift } from 'lucide-react';
import { OFFERS_DATA } from '../data/mockData';
import { Offer } from '../types';

interface OffersSectionProps {
  onSelectOfferCode?: (code: string) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ onSelectOfferCode }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    if (onSelectOfferCode) onSelectOfferCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section id="offers" className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-2 text-rose-500 text-xs font-bold tracking-[0.2em] uppercase">
            <Gift className="w-3.5 h-3.5" />
            <span>EXCLUSIVE PROMOTIONS</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white tracking-wide mt-1">
            PREMIUM OFFERS &amp; REWARDS
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 mt-1">
            Redeem curated discounts during checkout. <span className="text-neutral-500 font-mono">(Demo promotional pool)</span>
          </p>
        </div>
      </div>

      {/* Offers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {OFFERS_DATA.map((offer) => {
          const isCopied = copiedCode === offer.code;

          return (
            <div
              key={offer.code}
              className="relative bg-[#0d0d1a] border border-white/10 hover:border-rose-500/40 rounded-3xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between space-y-5"
            >
              {/* Subtle background glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="py-1 px-3 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold">
                    {offer.badge}
                  </span>
                  <span className="text-[11px] text-neutral-400 font-mono">
                    {offer.validTill}
                  </span>
                </div>

                <h3 className="font-cinzel text-xl font-bold text-white">
                  {offer.title}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {offer.description}
                </p>
              </div>

              {/* Coupon Code Pill & Copy Button */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="font-mono text-sm font-bold text-white bg-black/40 px-3 py-1.5 rounded-xl border border-white/10 tracking-widest">
                  {offer.code}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className={`py-2 px-3.5 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    isCopied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY CODE</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
