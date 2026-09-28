import React from 'react';
import { Armchair, Sparkles, AlertCircle, Info } from 'lucide-react';
import { Seat, SeatCategory } from '../../types';

interface SeatSelectorProps {
  seats: Seat[];
  selectedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
  basePrice: number;
}

export const SeatSelector: React.FC<SeatSelectorProps> = ({
  seats,
  selectedSeatIds,
  onToggleSeat,
  basePrice,
}) => {
  // Group seats by category and row
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  const getCategoryColor = (cat: SeatCategory) => {
    switch (cat) {
      case 'RECLINER':
        return 'text-amber-400';
      case 'PREMIUM':
        return 'text-rose-400';
      case 'CLASSIC':
        return 'text-neutral-300';
    }
  };

  return (
    <div className="space-y-8 bg-[#090912] border border-white/10 rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-rose-500">
            STEP 3 &bull; AUDITORIUM MAP
          </div>
          <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-white tracking-wide mt-1">
            SELECT YOUR SEATS
          </h2>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-white/10 border border-white/20" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-rose-600 border border-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.6)]" />
            <span className="text-white font-medium">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-neutral-800 border border-neutral-700 opacity-40 cursor-not-allowed" />
            <span>Occupied</span>
          </div>
        </div>
      </div>

      {/* Screen Representation */}
      <div className="space-y-3 pt-2">
        <div className="relative w-full max-w-2xl mx-auto">
          {/* Curved screen gradient line */}
          <div className="h-2 w-full bg-gradient-to-r from-transparent via-rose-500 to-transparent rounded-[50%] blur-[1px] shadow-[0_0_25px_rgba(244,63,94,0.7)]" />
          <div className="h-10 w-full bg-gradient-to-b from-rose-500/15 via-rose-500/5 to-transparent rounded-[50%] -mt-1 opacity-70 pointer-events-none" />
        </div>
        <p className="text-center font-mono text-[11px] tracking-[0.35em] text-neutral-500 uppercase">
          SCREEN THIS WAY
        </p>
      </div>

      {/* Seating Grid */}
      <div className="space-y-6 max-w-3xl mx-auto overflow-x-auto pb-4">
        {/* Category Header: Recliner */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-neutral-400 border-b border-white/5 pb-1">
            <span className="font-semibold text-amber-400 tracking-wider">
              RECLINER LOUNGE &bull; ₹{basePrice + 200}
            </span>
            <span className="text-[11px] text-neutral-500">Luxury plush leather recliners</span>
          </div>
          <div className="space-y-2">
            {['A', 'B'].map((rowLetter) => (
              <SeatRow
                key={rowLetter}
                rowLetter={rowLetter}
                seats={seats.filter((s) => s.row === rowLetter)}
                selectedSeatIds={selectedSeatIds}
                onToggleSeat={onToggleSeat}
                isRecliner
              />
            ))}
          </div>
        </div>

        {/* Category Header: Premium */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs text-neutral-400 border-b border-white/5 pb-1">
            <span className="font-semibold text-rose-400 tracking-wider">
              PRIME AUDI &bull; ₹{basePrice}
            </span>
            <span className="text-[11px] text-neutral-500">Optimal viewing angle & Dolby Atmos sweetspot</span>
          </div>
          <div className="space-y-2">
            {['C', 'D'].map((rowLetter) => (
              <SeatRow
                key={rowLetter}
                rowLetter={rowLetter}
                seats={seats.filter((s) => s.row === rowLetter)}
                selectedSeatIds={selectedSeatIds}
                onToggleSeat={onToggleSeat}
              />
            ))}
          </div>
        </div>

        {/* Category Header: Classic */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs text-neutral-400 border-b border-white/5 pb-1">
            <span className="font-semibold text-neutral-300 tracking-wider">
              CLASSIC &bull; ₹{Math.max(180, basePrice - 100)}
            </span>
            <span className="text-[11px] text-neutral-500">Standard cinema auditorium seating</span>
          </div>
          <div className="space-y-2">
            {['E', 'F', 'G'].map((rowLetter) => (
              <SeatRow
                key={rowLetter}
                rowLetter={rowLetter}
                seats={seats.filter((s) => s.row === rowLetter)}
                selectedSeatIds={selectedSeatIds}
                onToggleSeat={onToggleSeat}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Selected Seats Counter at Bottom of Map */}
      <div className="bg-[#121222] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <Armchair className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-neutral-400">
              Selected Seats ({selectedSeatIds.length} tickets):
            </div>
            <div className="text-base font-bold text-white font-mono">
              {selectedSeatIds.length > 0 ? selectedSeatIds.join(', ') : 'No seats selected'}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-neutral-400">Seats Subtotal:</div>
          <div className="text-xl font-black text-rose-400 font-mono">
            ₹
            {selectedSeatIds.reduce((sum, id) => {
              const seat = seats.find((s) => s.id === id);
              return sum + (seat ? seat.price : basePrice);
            }, 0)}
          </div>
        </div>
      </div>
    </div>
  );
};

interface SeatRowProps {
  rowLetter: string;
  seats: Seat[];
  selectedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
  isRecliner?: boolean;
}

const SeatRow: React.FC<SeatRowProps> = ({
  rowLetter,
  seats,
  selectedSeatIds,
  onToggleSeat,
  isRecliner = false,
}) => {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-3">
      {/* Row Letter */}
      <span className="w-6 text-center font-mono font-bold text-xs text-neutral-500">
        {rowLetter}
      </span>

      {/* Left wing (seats 1-4) */}
      <div className="flex items-center gap-1.5 md:gap-2">
        {seats.slice(0, 4).map((seat) => (
          <SeatButton
            key={seat.id}
            seat={seat}
            isSelected={selectedSeatIds.includes(seat.id)}
            onToggle={() => onToggleSeat(seat.id)}
            isRecliner={isRecliner}
          />
        ))}
      </div>

      {/* Center Aisle */}
      <div className="w-4 md:w-8" />

      {/* Right wing (seats 5-8 or 5-10) */}
      <div className="flex items-center gap-1.5 md:gap-2">
        {seats.slice(4).map((seat) => (
          <SeatButton
            key={seat.id}
            seat={seat}
            isSelected={selectedSeatIds.includes(seat.id)}
            onToggle={() => onToggleSeat(seat.id)}
            isRecliner={isRecliner}
          />
        ))}
      </div>

      {/* Row Letter right */}
      <span className="w-6 text-center font-mono font-bold text-xs text-neutral-500">
        {rowLetter}
      </span>
    </div>
  );
};

interface SeatButtonProps {
  seat: Seat;
  isSelected: boolean;
  onToggle: () => void;
  isRecliner: boolean;
}

const SeatButton: React.FC<SeatButtonProps> = ({
  seat,
  isSelected,
  onToggle,
  isRecliner,
}) => {
  const isOccupied = seat.status === 'occupied';

  return (
    <button
      type="button"
      disabled={isOccupied}
      onClick={onToggle}
      title={`Seat ${seat.id} • ${seat.category} • ₹${seat.price}`}
      className={`relative transition-all duration-200 cursor-pointer flex flex-col items-center justify-center rounded-lg ${
        isRecliner ? 'w-8 h-8 md:w-9 md:h-9' : 'w-7 h-7 md:w-8 md:h-8'
      } ${
        isOccupied
          ? 'bg-neutral-800/80 border border-neutral-700/60 text-neutral-600 cursor-not-allowed opacity-40'
          : isSelected
          ? 'bg-rose-600 text-white border border-rose-400 scale-110 shadow-[0_0_15px_rgba(244,63,94,0.7)] z-10'
          : 'bg-[#161626] hover:bg-white/20 border border-white/10 hover:border-white/30 text-neutral-300 hover:scale-105'
      }`}
    >
      <span className="text-[10px] font-mono font-semibold">
        {seat.col}
      </span>
      {/* 3D Seat cushion line */}
      <span
        className={`w-3/4 h-[2px] rounded-full mt-0.5 ${
          isSelected ? 'bg-rose-300' : 'bg-white/20'
        }`}
      />
    </button>
  );
};
