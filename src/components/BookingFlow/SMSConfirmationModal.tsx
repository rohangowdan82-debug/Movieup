import React from 'react';
import { X, MessageSquare, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { Booking } from '../../types';

interface SMSConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking;
}

export const SMSConfirmationModal: React.FC<SMSConfirmationModalProps> = ({
  isOpen,
  onClose,
  booking,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/85 backdrop-blur-xl">
      <div className="relative w-full max-w-sm bg-[#0e0e1a] border border-white/10 rounded-3xl shadow-2xl p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              DEMO SMS NOTIFICATION
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Realistic Mobile SMS Card */}
        <div className="bg-[#141424] border border-white/10 rounded-2xl p-4 space-y-3 font-sans text-xs">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[11px] text-neutral-400">
            <span className="font-semibold text-white">MovieUp</span>
            <span className="font-mono">Just Now</span>
          </div>

          <div className="space-y-2 text-neutral-200 leading-relaxed">
            <p className="font-bold text-white text-sm">
              Your booking is confirmed!
            </p>
            <div className="space-y-1 text-neutral-300 font-mono text-[11px] bg-black/30 p-2.5 rounded-lg border border-white/5">
              <div><strong className="text-neutral-400 font-sans">Movie:</strong> {booking.movieTitle}</div>
              <div><strong className="text-neutral-400 font-sans">Cinema:</strong> {booking.cinemaName}</div>
              <div><strong className="text-neutral-400 font-sans">Date:</strong> {booking.date.split(' ').slice(0, 2).join(' ')}</div>
              <div><strong className="text-neutral-400 font-sans">Time:</strong> {booking.time}</div>
              <div><strong className="text-neutral-400 font-sans">Seats:</strong> {booking.seats.join(', ')}</div>
              <div><strong className="text-neutral-400 font-sans">Booking ID:</strong> {booking.id}</div>
              <div><strong className="text-neutral-400 font-sans">Amount:</strong> ₹{booking.totalPaid}</div>
            </div>

            <div className="space-y-1 pt-1 text-emerald-400 text-xs">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Payment confirmed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Ticket booked</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-center text-neutral-500">
          This is an interactive demonstration SMS preview. Real carrier SMS gateways require provisioned telecom sender IDs.
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs transition-colors"
        >
          Close Preview
        </button>
      </div>
    </div>
  );
};
