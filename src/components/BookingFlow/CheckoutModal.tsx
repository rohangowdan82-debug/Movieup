import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Smartphone, Building2, Wallet, Check, AlertCircle } from 'lucide-react';
import { Movie, Cinema, Showtime } from '../../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: Movie;
  cinema: Cinema;
  selectedDate: string;
  showtime: Showtime;
  selectedSeatIds: string[];
  total: number;
  onConfirmPayment: (paymentMethod: string) => void;
}

type PaymentMethodType = 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET';

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  movie,
  cinema,
  selectedDate,
  showtime,
  selectedSeatIds,
  total,
  onConfirmPayment,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('UPI');
  const [upiId, setUpiId] = useState('rohangowda@oksbi');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'GPay' | 'PhonePe' | 'Paytm'>('GPay');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardHolder, setCardHolder] = useState('DEMO CINEMA USER');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [selectedWallet, setSelectedWallet] = useState('MovieUp Cinema Cash');

  if (!isOpen) return null;

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    let methodDetail = 'UPI (Instant)';
    if (selectedMethod === 'CARD') methodDetail = 'Demo Credit/Debit Card';
    else if (selectedMethod === 'NETBANKING') methodDetail = `Net Banking (${selectedBank})`;
    else if (selectedMethod === 'WALLET') methodDetail = `Digital Wallet (${selectedWallet})`;
    else methodDetail = `UPI (${selectedUpiApp})`;

    onConfirmPayment(methodDetail);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/85 backdrop-blur-2xl">
      <div className="relative w-full max-w-xl bg-[#0e0e1a] border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="font-cinzel text-xl font-bold text-white tracking-wide">
              SECURE CHECKOUT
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

        {/* Demo Payment Notice Banner */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <strong className="font-semibold text-white">DEMO PAYMENT MODE:</strong> Real money or banking PINs are never requested. All transactions are simulated for the preview experience.
          </div>
        </div>

        {/* Booking Snapshot */}
        <div className="bg-[#121222] border border-white/5 rounded-2xl p-3.5 flex items-center justify-between text-xs">
          <div>
            <div className="font-bold text-white line-clamp-1">{movie.title}</div>
            <div className="text-neutral-400">
              {cinema.name} &bull; {selectedDate.split(' ').slice(0, 2).join(' ')} &bull; {showtime.time}
            </div>
            <div className="text-neutral-400 mt-0.5">
              Seats: <span className="font-mono text-white font-semibold">{selectedSeatIds.join(', ')}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-neutral-400">Payable:</span>
            <div className="text-xl font-black text-rose-400 font-mono">₹{total}</div>
          </div>
        </div>

        {/* Payment Methods Tabs */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            SELECT PAYMENT METHOD
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'UPI', label: 'UPI Instant', icon: Smartphone },
              { id: 'CARD', label: 'Cards', icon: CreditCard },
              { id: 'NETBANKING', label: 'Net Banking', icon: Building2 },
              { id: 'WALLET', label: 'Wallets', icon: Wallet },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedMethod === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedMethod(tab.id as PaymentMethodType)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-500/20 border-rose-500 text-white shadow-lg shadow-rose-950/30'
                      : 'bg-white/[0.02] border-white/5 text-neutral-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Details based on Selected Method */}
        <form onSubmit={handleSubmitPayment} className="space-y-4">
          {selectedMethod === 'UPI' && (
            <div className="space-y-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <div className="text-xs font-semibold text-neutral-300">
                Choose UPI App:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setSelectedUpiApp(app as any)}
                    className={`p-2.5 rounded-xl border text-xs font-medium transition-colors ${
                      selectedUpiApp === app
                        ? 'bg-rose-600/30 border-rose-500 text-white'
                        : 'bg-white/5 border-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
              <div className="space-y-1 pt-1">
                <label className="text-[11px] text-neutral-400">Virtual Payment Address (VPA)</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="username@upi"
                  className="w-full bg-[#11111e] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-rose-500 font-mono"
                />
              </div>
            </div>
          )}

          {selectedMethod === 'CARD' && (
            <div className="space-y-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <div className="space-y-1">
                <label className="text-[11px] text-neutral-400">Demo Card Number</label>
                <input
                  type="text"
                  readOnly
                  value={cardNumber}
                  className="w-full bg-[#11111e] border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 font-mono cursor-not-allowed"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] text-neutral-400">Expiry (MM/YY)</label>
                  <input
                    type="text"
                    readOnly
                    value="12 / 29"
                    className="w-full bg-[#11111e] border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 font-mono cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-neutral-400">Demo CVV</label>
                  <input
                    type="text"
                    readOnly
                    value="•••"
                    className="w-full bg-[#11111e] border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 font-mono cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          )}

          {selectedMethod === 'NETBANKING' && (
            <div className="space-y-2 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <label className="text-[11px] text-neutral-400">Select Bank</label>
              <div className="grid grid-cols-2 gap-2">
                {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank) => (
                  <button
                    key={bank}
                    type="button"
                    onClick={() => setSelectedBank(bank)}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left truncate transition-colors ${
                      selectedBank === bank
                        ? 'bg-rose-600/30 border-rose-500 text-white'
                        : 'bg-white/5 border-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedMethod === 'WALLET' && (
            <div className="space-y-2 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <label className="text-[11px] text-neutral-400">Select Digital Wallet</label>
              <div className="space-y-2">
                {['MovieUp Cinema Cash (Balance: ₹1,500)', 'Amazon Pay Balance', 'Paytm Wallet'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setSelectedWallet(w)}
                    className={`w-full p-2.5 rounded-xl border text-xs font-medium text-left flex items-center justify-between transition-colors ${
                      selectedWallet === w
                        ? 'bg-rose-600/30 border-rose-500 text-white'
                        : 'bg-white/5 border-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{w}</span>
                    {selectedWallet === w && <Check className="w-3.5 h-3.5 text-rose-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Submit Pay Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm tracking-wider transition-all shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] cursor-pointer"
            >
              PAY ₹{total} (DEMO TRANSACTION)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
