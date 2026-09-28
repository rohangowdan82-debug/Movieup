import React from 'react';
import { Clock, Film, Sparkles, Volume2 } from 'lucide-react';
import { Showtime } from '../../types';

interface TimeSelectorProps {
  showtimes: Showtime[];
  selectedShowtime: Showtime | null;
  onSelectShowtime: (show: Showtime) => void;
}

export const TimeSelector: React.FC<TimeSelectorProps> = ({
  showtimes,
  selectedShowtime,
  onSelectShowtime,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
          <Clock className="w-3.5 h-3.5 text-rose-500" />
          <span>SELECT SHOWTIME</span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[11px] text-neutral-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Limited
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" /> Sold Out
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {showtimes.map((show) => {
          const isSelected = selectedShowtime?.id === show.id;
          const isSoldOut = show.status === 'sold_out';

          let statusBadgeColor = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
          let statusText = 'Available';
          if (show.status === 'limited') {
            statusBadgeColor = 'text-amber-400 border-amber-500/30 bg-amber-500/10';
            statusText = 'Filling Fast';
          } else if (isSoldOut) {
            statusBadgeColor = 'text-rose-400 border-rose-500/30 bg-rose-500/10';
            statusText = 'Sold Out';
          }

          return (
            <button
              key={show.id}
              type="button"
              disabled={isSoldOut}
              onClick={() => onSelectShowtime(show)}
              className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between space-y-2.5 ${
                isSoldOut
                  ? 'opacity-40 bg-white/[0.01] border-white/5 cursor-not-allowed'
                  : isSelected
                  ? 'bg-rose-500/15 border-rose-500 shadow-xl shadow-rose-950/40 -translate-y-1 text-white cursor-pointer'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 hover:border-white/20 text-neutral-200 cursor-pointer'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-base font-bold tracking-tight">
                    {show.time}
                  </span>
                  <span className="text-xs font-semibold text-rose-300 font-mono">
                    ₹{show.basePrice}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1 flex items-center justify-between">
                  <span>{show.screen}</span>
                  <span className="font-bold text-[10px] text-neutral-300 uppercase">
                    {show.format}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px]">
                <span className="text-neutral-500 truncate">{show.soundSystem}</span>
                <span className={`px-1.5 py-0.5 rounded border ${statusBadgeColor}`}>
                  {statusText}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
