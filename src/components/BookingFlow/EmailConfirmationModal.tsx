import React from 'react';
import { X, Mail, CheckCircle, Ticket, Film } from 'lucide-react';
import { Booking } from '../../types';

interface EmailConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking;
}

export const EmailConfirmationModal: React.FC<EmailConfirmationModalProps> = ({
  isOpen,
  onClose,
  booking,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/85 backdrop-blur-xl">
      <div className="relative w-full max-w-lg bg-[#0e0e1a] border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-rose-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              DEMO EMAIL RECEIPT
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

        {/* Email Inbox Preview Frame */}
        <div className="bg-[#141424] border border-white/10 rounded-2xl overflow-hidden text-xs">
          {/* Email Headers */}
          <div className="p-4 bg-[#0a0a14] border-b border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-neutral-400 text-[11px]">
              <span>From: <strong className="text-white">tickets@movieup.cinema</strong></span>
              <span className="font-mono">Today, {booking.time}</span>
            </div>
            <div className="text-neutral-400 text-[11px]">
              To: <strong className="text-white">{booking.userEmail}</strong>
            </div>
            <div className="text-sm font-bold text-white pt-1">
              Subject: MovieUp Booking Confirmed – {booking.id}
            </div>
          </div>

          {/* Email Body */}
          <div className="p-5 space-y-4 text-neutral-300">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <CheckCircle className="w-4 h-4" />
              <span>Your movie ticket has been successfully booked.</span>
            </div>

            <p className="text-neutral-400 text-[11px]">
              Dear Moviegoer, thank you for booking with MovieUp. Please present the QR code or your Booking ID at the cinema entrance.
            </p>

            <div className="bg-[#1b1b2d] rounded-xl p-3.5 space-y-2 border border-white/5 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-400 font-sans">Movie</span>
                <span className="font-bold text-white">{booking.movieTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-sans">Cinema</span>
                <span className="text-white">{booking.cinemaName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-sans">Date &amp; Time</span>
                <span className="text-rose-300">{booking.date} &bull; {booking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-sans">Seats</span>
                <span className="text-emerald-400 font-bold">{booking.seats.join(', ')}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2">
                <span className="text-neutral-400 font-sans">Total Paid</span>
                <span className="text-white font-bold">₹{booking.totalPaid}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-sans">Booking ID</span>
                <span className="text-rose-400 font-bold">{booking.id}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-center text-neutral-500">
          This is an interactive demo email preview. No third-party SMTP server or mailbox was contacted.
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs transition-colors"
        >
          Close Email Preview
        </button>
      </div>
    </div>
  );
};
