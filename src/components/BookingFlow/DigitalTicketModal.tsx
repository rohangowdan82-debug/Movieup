import React, { useRef } from 'react';
import { Download, Home, Ticket, MessageSquare, Mail, Sparkles, CheckCircle2, QrCode } from 'lucide-react';
import { Booking } from '../../types';

interface DigitalTicketModalProps {
  booking: Booking;
  onBackToHome: () => void;
  onViewMyTickets: () => void;
  onOpenSmsPreview: () => void;
  onOpenEmailPreview: () => void;
}

export const DigitalTicketModal: React.FC<DigitalTicketModalProps> = ({
  booking,
  onBackToHome,
  onViewMyTickets,
  onOpenSmsPreview,
  onOpenEmailPreview,
}) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  // Safe client-side ticket print/download
  const handleDownloadTicket = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 py-8 md:py-12 bg-[#050509]/90 backdrop-blur-2xl flex items-center justify-center">
      <div className="w-full max-w-lg space-y-6">
        {/* Ticket Container with Perforated Tear-off Styling */}
        <div
          ref={ticketRef}
          className="relative bg-[#0d0d1a] border border-white/10 rounded-3xl shadow-2xl overflow-hidden print:border-none print:shadow-none"
        >
          {/* Glowing Top Banner */}
          <div className="bg-gradient-to-r from-rose-900/60 via-purple-900/50 to-rose-900/60 border-b border-white/10 p-5 text-center relative">
            <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold tracking-widest text-emerald-400 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>BOOKING CONFIRMED</span>
            </div>
            <h2 className="font-cinzel text-2xl md:text-3xl font-black text-white tracking-[0.2em]">
              MOVIEUP
            </h2>
            <p className="text-[10px] tracking-[0.25em] text-rose-200/70 font-mono mt-0.5">
              OFFICIAL DIGITAL ADMISSION PASS
            </p>
          </div>

          {/* Main Ticket Body */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="flex gap-4">
              <img
                src={booking.moviePoster}
                alt={booking.movieTitle}
                className="w-20 h-28 object-cover rounded-xl shadow-md border border-white/10 shrink-0"
              />
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  {booking.format}
                </span>
                <h3 className="font-cinzel text-xl font-bold text-white leading-tight">
                  {booking.movieTitle}
                </h3>
                <p className="text-xs text-neutral-400">
                  {booking.language} &bull; English Subtitles
                </p>
                <div className="pt-1 text-xs text-neutral-300">
                  <span className="text-neutral-500">Cinema:</span>{' '}
                  <strong className="text-white font-medium">{booking.cinemaName}</strong>
                </div>
              </div>
            </div>

            {/* Key Grid Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#131325] p-3.5 rounded-2xl border border-white/5 text-center">
              <div>
                <span className="text-[10px] uppercase font-mono text-neutral-500">DATE</span>
                <p className="text-xs font-bold text-white font-mono mt-0.5">{booking.date}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono text-neutral-500">TIME</span>
                <p className="text-xs font-bold text-rose-400 font-mono mt-0.5">{booking.time}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono text-neutral-500">AUDI</span>
                <p className="text-xs font-bold text-white font-mono mt-0.5">{booking.screen}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono text-neutral-500">SEATS</span>
                <p className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
                  {booking.seats.join(', ')}
                </p>
              </div>
            </div>

            {/* Perforated Divider */}
            <div className="relative flex items-center justify-between -mx-6 md:-mx-8">
              <div className="w-5 h-10 bg-[#050509] rounded-r-full border-r border-t border-b border-white/10" />
              <div className="flex-1 border-t-2 border-dashed border-white/15 mx-2" />
              <div className="w-5 h-10 bg-[#050509] rounded-l-full border-l border-t border-b border-white/10" />
            </div>

            {/* QR Code & Transaction Details */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
              <div className="space-y-1.5 text-xs text-left">
                <div>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">BOOKING ID</span>
                  <div className="font-mono text-base font-bold text-white tracking-wider">
                    {booking.id}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">TOTAL PAID</span>
                  <div className="font-mono text-sm font-semibold text-rose-400">
                    ₹{booking.totalPaid} &bull; {booking.paymentStatus}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">ISSUED TO</span>
                  <div className="text-xs text-neutral-300 truncate max-w-[200px]">
                    {booking.userEmail}
                  </div>
                </div>
              </div>

              {/* High-Resolution SVG QR Code Representation */}
              <div className="p-3 bg-white rounded-2xl shadow-xl shrink-0 flex flex-col items-center">
                <svg
                  className="w-24 h-24 text-neutral-900"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                >
                  {/* Outer corner markers */}
                  <rect x="5" y="5" width="26" height="26" rx="4" fill="black" />
                  <rect x="9" y="9" width="18" height="18" fill="white" />
                  <rect x="13" y="13" width="10" height="10" fill="black" />

                  <rect x="69" y="5" width="26" height="26" rx="4" fill="black" />
                  <rect x="73" y="9" width="18" height="18" fill="white" />
                  <rect x="77" y="13" width="10" height="10" fill="black" />

                  <rect x="5" y="69" width="26" height="26" rx="4" fill="black" />
                  <rect x="9" y="73" width="18" height="18" fill="white" />
                  <rect x="13" y="77" width="10" height="10" fill="black" />

                  {/* QR Matrix Dots */}
                  <rect x="36" y="10" width="6" height="6" />
                  <rect x="46" y="10" width="6" height="6" />
                  <rect x="56" y="14" width="6" height="6" />
                  <rect x="36" y="24" width="6" height="6" />
                  <rect x="46" y="20" width="6" height="6" />

                  <rect x="10" y="38" width="6" height="6" />
                  <rect x="20" y="44" width="6" height="6" />
                  <rect x="36" y="38" width="8" height="8" />
                  <rect x="48" y="44" width="6" height="6" />
                  <rect x="60" y="38" width="6" height="6" />
                  <rect x="72" y="44" width="6" height="6" />
                  <rect x="84" y="38" width="6" height="6" />

                  <rect x="38" y="60" width="8" height="8" />
                  <rect x="52" y="68" width="6" height="6" />
                  <rect x="68" y="62" width="6" height="6" />
                  <rect x="80" y="72" width="6" height="6" />
                  <rect x="44" y="80" width="8" height="8" />
                  <rect x="64" y="80" width="6" height="6" />
                  <rect x="78" y="84" width="6" height="6" />
                </svg>
                <span className="text-[9px] font-mono text-neutral-800 font-bold mt-1">
                  SCAN AT GATE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Simulation Previews (SMS / Email) */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenSmsPreview}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 text-xs font-medium transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>View Demo SMS</span>
          </button>
          <button
            type="button"
            onClick={onOpenEmailPreview}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 text-xs font-medium transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            <span>View Demo Email</span>
          </button>
        </div>

        {/* Primary Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={handleDownloadTicket}
            className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/10"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD TICKET</span>
          </button>

          <button
            type="button"
            onClick={onViewMyTickets}
            className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/10"
          >
            <Ticket className="w-4 h-4 text-rose-400" />
            <span>VIEW MY TICKETS</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-rose-600/30"
          >
            <Home className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </button>
        </div>
      </div>
    </div>
  );
};
