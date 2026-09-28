import React from 'react';
import { X, Ticket, Download, ArrowRight, Eye, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Booking } from '../types';

interface MyTicketsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onViewTicket: (booking: Booking) => void;
  onExploreMovies: () => void;
}

export const MyTicketsModal: React.FC<MyTicketsModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onViewTicket,
  onExploreMovies,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 md:p-6 bg-[#050509]/90 backdrop-blur-2xl flex items-center justify-center">
      <div className="relative w-full max-w-2xl bg-[#0d0d1a] border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8 space-y-6 my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-rose-500" />
            <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white tracking-wide">
              MY TICKETS &amp; BOOKINGS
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

        {/* Tickets List */}
        <div className="overflow-y-auto space-y-4 flex-1">
          {bookings.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-neutral-500">
                <Ticket className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">No Tickets Booked Yet</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                  Explore current blockbusters and experience cinema like never before.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMovies();
                }}
                className="py-2.5 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <span>DISCOVER MOVIES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-[#141424] border border-white/10 hover:border-rose-500/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={b.moviePoster}
                    alt={b.movieTitle}
                    className="w-16 h-22 object-cover rounded-xl border border-white/10 shadow shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-rose-300 px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/30">
                        {b.format}
                      </span>
                      <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3 h-3" />
                        {b.paymentStatus}
                      </span>
                    </div>

                    <h4 className="font-cinzel text-base font-bold text-white group-hover:text-rose-400 transition-colors">
                      {b.movieTitle}
                    </h4>

                    <div className="text-xs text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                      <span className="truncate max-w-[220px]">{b.cinemaName}</span>
                    </div>

                    <div className="text-xs text-neutral-300 font-mono">
                      <span>{b.date} &bull; {b.time} &bull; Seats: <strong>{b.seats.join(', ')}</strong></span>
                    </div>

                    <div className="text-[11px] text-neutral-400 font-mono">
                      ID: {b.id} &bull; Paid: ₹{b.totalPaid}
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewTicket(b);
                    }}
                    className="flex-1 sm:flex-none py-2 px-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>VIEW TICKET</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      window.print();
                    }}
                    className="flex-1 sm:flex-none py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>DOWNLOAD</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
