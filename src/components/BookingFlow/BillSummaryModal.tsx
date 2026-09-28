import React, { useState } from 'react';
import { X, Receipt, Tag, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { Movie, Cinema, Showtime, Offer } from '../../types';
import { OFFERS_DATA } from '../../data/mockData';

interface BillSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  onApplyCoupon: (code: string) => boolean;
  appliedCouponCode: string | null;
  onContinueToPayment: () => void;
}

export const BillSummaryModal: React.FC<BillSummaryModalProps> = ({
  isOpen,
  onClose,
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
  onApplyCoupon,
  appliedCouponCode,
  onContinueToPayment,
}) => {
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApply = (codeToUse?: string) => {
    const code = (codeToUse || promoCodeInput).trim().toUpperCase();
    if (!code) return;

    const success = onApplyCoupon(code);
    if (success) {
      setCouponSuccess(`Coupon ${code} applied successfully!`);
      setCouponError(null);
    } else {
      setCouponError('Invalid or expired coupon code.');
      setCouponSuccess(null);
    }
  };

  const avgSeatPrice =
    selectedSeatIds.length > 0 ? Math.round(subtotal / selectedSeatIds.length) : showtime.basePrice;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/85 backdrop-blur-2xl">
      <div className="relative w-full max-w-lg bg-[#0e0e1a] border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-rose-500" />
            <h3 className="font-cinzel text-xl font-bold text-white tracking-wide">
              BOOKING SUMMARY &amp; BILL
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Movie & Cinema info */}
        <div className="bg-[#121222] border border-white/5 rounded-2xl p-4 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="font-cinzel text-lg font-bold text-white">
                {movie.title}
              </h4>
              <p className="text-xs text-neutral-400 mt-0.5">
                {movie.primaryLanguage} &bull; {showtime.format} &bull; {showtime.screen}
              </p>
            </div>
            <div className="text-right">
              <span className="font-mono text-sm font-semibold text-rose-400">
                {showtime.time}
              </span>
              <p className="text-[11px] text-neutral-400">{selectedDate}</p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">
            {cinema.name}, {cinema.area}
          </p>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-neutral-300">
            <span>Seats ({selectedSeatIds.length}):</span>
            <span className="font-mono font-bold text-white">
              {selectedSeatIds.join(', ')}
            </span>
          </div>
        </div>

        {/* Complete Itemized Bill Before Payment */}
        <div className="space-y-3 pt-1">
          <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            DETAILED TICKET BILL
          </div>

          <div className="space-y-2 text-sm text-neutral-300">
            <div className="flex justify-between items-center">
              <span>
                Movie Ticket ({selectedSeatIds.length} &times; ₹{avgSeatPrice})
              </span>
              <span className="font-mono font-medium text-white">₹{subtotal}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-neutral-400">
              <span>Convenience Fee (Direct Cinema Protocol)</span>
              <span className="font-mono text-white">₹{convenienceFee}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-neutral-400">
              <span>Integrated Taxes &amp; GST (18%)</span>
              <span className="font-mono text-white">₹{taxes}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-emerald-400">
              <span>Discount</span>
              <span className="font-mono">{discount > 0 ? `-₹${discount}` : '-₹0'}</span>
            </div>
          </div>

          <div className="h-[1px] bg-white/10 my-3" />

          {/* Grand Total */}
          <div className="flex items-baseline justify-between pt-1">
            <span className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
              TOTAL AMOUNT PAYABLE
            </span>
            <span className="text-3xl font-black font-mono text-rose-400 drop-shadow-[0_0_15px_rgba(244,63,94,0.4)]">
              ₹{total}
            </span>
          </div>
        </div>

        {/* Promo Coupon Applicator */}
        <div className="space-y-2 bg-white/[0.02] p-3 rounded-2xl border border-white/5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
              <input
                type="text"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
                placeholder="Enter coupon code (e.g. FIRSTMOVIE)"
                className="w-full bg-[#11111d] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 outline-none uppercase font-mono tracking-wider focus:border-rose-500"
              />
            </div>
            <button
              type="button"
              onClick={() => handleApply()}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Apply
            </button>
          </div>

          {couponSuccess && (
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <Check className="w-3 h-3" /> {couponSuccess}
            </p>
          )}
          {couponError && (
            <p className="text-xs text-rose-400">{couponError}</p>
          )}

          {/* Quick Demo Coupons */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {OFFERS_DATA.map((off) => (
              <button
                key={off.code}
                type="button"
                onClick={() => {
                  setPromoCodeInput(off.code);
                  handleApply(off.code);
                }}
                className={`text-[10px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  appliedCouponCode === off.code
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-white/5 text-neutral-400 hover:text-white border-white/5'
                }`}
              >
                {off.code} ({off.badge})
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onContinueToPayment}
            className="w-full py-4 px-6 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm tracking-wider transition-all shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>CONTINUE TO PAYMENT (₹{total})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Transparent pricing guarantee &bull; No hidden charges</span>
        </div>
      </div>
    </div>
  );
};
