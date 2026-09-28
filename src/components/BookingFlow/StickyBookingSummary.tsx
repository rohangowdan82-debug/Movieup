import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Ticket, ShieldCheck, ArrowRight } from 'lucide-react';
import { Movie, Cinema, Showtime } from '../../types';

interface StickyBookingSummaryProps {
  movie: Movie;
  cinema: Cinema;
  selectedDate: string;
  showtime: Showtime;
  selectedSeatIds: string[];
  subtotal: number;
  convenienceFee: number;
  taxes: number;
  discount: number;
  total: number;
  onProceedToBill: () => void;
}

export const StickyBookingSummary: React.FC<StickyBookingSummaryProps> = ({
  movie,
  cinema,
  selectedDate,
  showtime,
  selectedSeatIds,
  subtotal,
  convenienceFee,
  taxes,
  discount,
  total,
  onProceedToBill,
}) => {
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  if (selectedSeatIds.length === 0) return null;

  return (
    <>
      {/* Desktop Sticky Sidebar (Visible on lg screens) */}
      <div className="hidden lg:block w-80 shrink-0">
        <div className="sticky top-28 bg-[#0d0d1a] border border-white/10 rounded-2xl p-5 shadow-2xl space-y-5">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Ticket className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Booking Summary
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <h4 className="font-cinzel text-base font-bold text-white line-clamp-1">
                {movie.title}
              </h4>
              <p className="text-xs text-neutral-400 mt-0.5">
                {movie.primaryLanguage} &bull; {showtime.format}
              </p>
            </div>

            <div className="text-xs text-neutral-300 space-y-1 bg-white/[0.02] p-3 rounded-xl border border-white/5">
              <p className="font-medium text-white truncate">{cinema.name}</p>
              <p className="text-neutral-400">{cinema.area}, {cinema.city}</p>
              <div className="flex items-center justify-between text-neutral-400 pt-1 text-[11px]">
                <span>{selectedDate.split(' ').slice(0, 2).join(' ')}</span>
                <span>{showtime.time}</span>
                <span>{showtime.screen}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-neutral-400">Seats ({selectedSeatIds.length})</span>
              <span className="font-mono font-bold text-white">
                {selectedSeatIds.join(', ')}
              </span>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-neutral-400 pt-3 border-t border-white/5">
              <div className="flex justify-between">
                <span>Tickets Subtotal</span>
                <span className="font-mono text-neutral-200">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Convenience Fee</span>
                <span className="font-mono text-neutral-200">₹{convenienceFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Integrated GST (18%)</span>
                <span className="font-mono text-neutral-200">₹{taxes}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Applied Discount</span>
                  <span className="font-mono">-₹{discount}</span>
                </div>
              )}
            </div>

            <div className="flex items-baseline justify-between pt-3 border-t border-white/10">
              <div>
                <span className="text-xs text-neutral-400 uppercase">Total Amount</span>
                <div className="text-2xl font-black text-rose-400 font-mono">
                  ₹{total}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToBill}
              className="w-full py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wider transition-all shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>VIEW BILL &amp; PAY</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Expandable Panel (Visible on screens < lg) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0d0d1a]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl">
        {/* Expandable Breakdown Drawer */}
        {isMobileExpanded && (
          <div className="p-4 space-y-3 border-b border-white/5 bg-[#080811] text-xs">
            <div className="flex justify-between font-semibold text-white">
              <span>{movie.title}</span>
              <span className="font-mono">{showtime.time}</span>
            </div>
            <div className="text-neutral-400 text-[11px]">
              {cinema.name} &bull; {selectedDate} &bull; {selectedSeatIds.join(', ')}
            </div>
            <div className="space-y-1 text-neutral-400 pt-2 border-t border-white/5">
              <div className="flex justify-between">
                <span>Tickets Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Convenience Fee &amp; Taxes</span>
                <span>₹{convenienceFee + taxes}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bar */}
        <div className="p-3.5 px-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setIsMobileExpanded(!isMobileExpanded)}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <div>
              <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                <span>{selectedSeatIds.length} Seats &bull;</span>
                <span className="font-mono">{selectedSeatIds.join(', ')}</span>
                {isMobileExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" />
                )}
              </div>
              <div className="text-lg font-black text-rose-400 font-mono">
                ₹{total}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onProceedToBill}
            className="py-3 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wider transition-all shadow-md shadow-rose-600/30 flex items-center gap-1.5 cursor-pointer"
          >
            <span>CONTINUE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
